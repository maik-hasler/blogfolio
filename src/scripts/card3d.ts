/**
 * The hero card as a real 3D object: drag to spin it (with momentum), let go
 * and it settles on whichever face is closer. Loaded lazily, only when WebGL
 * is available; the static SVG card stays as the fallback.
 */
import {
  CanvasTexture,
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { rasterizeSvg } from './rasterize';

const CARD_W = 0.63;
const CARD_H = 0.88;
const CARD_DEPTH = 0.004;
const CORNER = 0.032;
const TEXTURE_WIDTH = 1260;

const DRAG_SPEED = 0.012;
const FRICTION = 0.94;
const SETTLE = 0.08;
const MAX_PITCH = 0.7;

export interface CardControls {
  flip(): void;
  onFaceChange(listener: (face: 'front' | 'back') => void): void;
  dispose(): void;
}

function roundedRect(width: number, height: number, radius: number): Shape {
  const x = -width / 2;
  const y = -height / 2;
  const shape = new Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

/** A flat face whose UVs span the card exactly, so the texture lines up with the corners. */
function faceGeometry(shape: Shape, mirror = false): ShapeGeometry {
  const geometry = new ShapeGeometry(shape, 12);
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < position.count; i++) {
    const u = position.getX(i) / CARD_W + 0.5;
    uv.setXY(i, mirror ? 1 - u : u, position.getY(i) / CARD_H + 0.5);
  }
  uv.needsUpdate = true;
  return geometry;
}

function texture(canvas: HTMLCanvasElement, renderer: WebGLRenderer): CanvasTexture {
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return map;
}

export async function mountCard(
  container: HTMLElement,
  front: SVGSVGElement,
  back: SVGSVGElement,
): Promise<CardControls> {
  const [frontCanvas, backCanvas] = await Promise.all([
    rasterizeSvg(front, TEXTURE_WIDTH),
    rasterizeSvg(back, TEXTURE_WIDTH),
  ]);

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.className = 'card3d';
  canvas.setAttribute('aria-hidden', 'true');

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new PerspectiveCamera(28, 1, 0.1, 10);
  camera.position.set(0, 0, 2.15);

  const shape = roundedRect(CARD_W, CARD_H, CORNER);
  const card = new Group();

  // Foil front: clear coat plus a thin-film sheen that shifts with the angle.
  const frontMaterial = new MeshPhysicalMaterial({
    map: texture(frontCanvas, renderer),
    roughness: 0.62,
    metalness: 0.05,
    specularIntensity: 0.5,
    clearcoat: 0.35,
    clearcoatRoughness: 0.3,
    iridescence: 0.35,
    iridescenceIOR: 1.35,
    iridescenceThicknessMinimum: 180,
    iridescenceThicknessMaximum: 620,
    envMapIntensity: 0.45,
  });
  const frontFace = new Mesh(faceGeometry(shape, false), frontMaterial);
  frontFace.position.z = CARD_DEPTH / 2 + 0.0002;

  const backMaterial = new MeshStandardMaterial({
    map: texture(backCanvas, renderer),
    roughness: 0.55,
    metalness: 0.05,
  });
  const backFace = new Mesh(faceGeometry(shape, false), backMaterial);
  backFace.rotation.y = Math.PI;
  backFace.position.z = -CARD_DEPTH / 2 - 0.0002;

  const core = new Mesh(
    new ExtrudeGeometry(shape, { depth: CARD_DEPTH, bevelEnabled: false, curveSegments: 12 }),
    new MeshStandardMaterial({ color: new Color('#1a1a1c'), roughness: 0.8, side: DoubleSide }),
  );
  core.position.z = -CARD_DEPTH / 2;

  card.add(core, frontFace, backFace);
  scene.add(card);

  container.append(canvas);

  // --- Interaction -------------------------------------------------------
  let yaw = -0.35;
  let pitch = 0.08;
  let velocityYaw = 0;
  let velocityPitch = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let targetYaw: number | null = null;
  let face: 'front' | 'back' = 'front';
  const faceListeners: ((face: 'front' | 'back') => void)[] = [];

  const nearestFace = (angle: number) => Math.round(angle / Math.PI) * Math.PI;
  const faceOf = (angle: number): 'front' | 'back' =>
    Math.round(angle / Math.PI) % 2 === 0 ? 'front' : 'back';

  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    targetYaw = null;
    lastX = event.clientX;
    lastY = event.clientY;
    velocityYaw = 0;
    velocityPitch = 0;
    canvas.setPointerCapture(event.pointerId);
    wake();
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.pointerType === 'mouse' ? event.clientY - lastY : 0;
    lastX = event.clientX;
    lastY = event.clientY;
    velocityYaw = dx * DRAG_SPEED;
    velocityPitch = dy * DRAG_SPEED;
    yaw += velocityYaw;
    pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, pitch + velocityPitch));
  });
  const release = () => {
    dragging = false;
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  // --- Rendering ---------------------------------------------------------
  const resize = () => {
    const { width, height } = container.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    wake();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  let frame = 0;
  let visible = true;
  const tick = () => {
    frame = 0;
    if (!dragging) {
      yaw += velocityYaw;
      velocityYaw *= FRICTION;
      velocityPitch *= FRICTION;
      if (Math.abs(velocityYaw) < 0.004) {
        const goal = targetYaw ?? nearestFace(yaw);
        yaw += (goal - yaw) * SETTLE;
        if (Math.abs(goal - yaw) < 0.0005) {
          yaw = goal;
          targetYaw = null;
        }
      }
      pitch += (0 - pitch) * SETTLE * 0.6;
    }
    card.rotation.set(pitch, yaw, 0);
    renderer.render(scene, camera);

    const nextFace = faceOf(yaw);
    if (nextFace !== face) {
      face = nextFace;
      faceListeners.forEach((listener) => listener(face));
    }

    const moving = dragging || Math.abs(velocityYaw) > 1e-4 || Math.abs(pitch) > 1e-4 || yaw !== nearestFace(yaw);
    if (moving && visible) frame = requestAnimationFrame(tick);
  };
  const wake = () => {
    if (!frame && visible) frame = requestAnimationFrame(tick);
  };

  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  visibility.observe(container);

  resize();
  // A small turn on arrival, so it's obvious the card is three-dimensional.
  targetYaw = 0;
  wake();

  return {
    flip() {
      targetYaw = nearestFace(yaw) + Math.PI;
      velocityYaw = 0;
      wake();
    },
    onFaceChange(listener) {
      faceListeners.push(listener);
    },
    dispose() {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      renderer.dispose();
      canvas.remove();
    },
  };
}
