/**
 * Turns an inline SVG into a canvas, for use as a WebGL texture.
 *
 * An SVG loaded as an image can't reach external files, so images and the
 * fonts it uses are inlined as data URLs first.
 */

const FONT_FILES: Record<string, string[]> = {
  Cinzel: ['/fonts/cinzel-400-900-normal.woff2'],
  'EB Garamond': ['/fonts/eb-garamond-400-normal.woff2', '/fonts/eb-garamond-400-italic.woff2'],
  Inter: ['/fonts/inter-400-700-normal.woff2'],
};

const dataUrlCache = new Map<string, Promise<string>>();

function toDataUrl(url: string): Promise<string> {
  if (url.startsWith('data:')) return Promise.resolve(url);
  let cached = dataUrlCache.get(url);
  if (!cached) {
    cached = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to load ${url}: ${response.status}`);
        return response.blob();
      })
      .then(
        (blob) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(blob);
          }),
      );
    dataUrlCache.set(url, cached);
  }
  return cached;
}

async function fontFaceCss(): Promise<string> {
  const rules = await Promise.all(
    Object.entries(FONT_FILES).flatMap(([family, files]) =>
      files.map(async (file) => {
        const src = await toDataUrl(file);
        const italic = file.includes('italic');
        const weight = file.includes('400-900') ? '400 900' : file.includes('400-700') ? '400 700' : '400';
        return `@font-face{font-family:"${family}";src:url(${src}) format("woff2");font-weight:${weight};font-style:${italic ? 'italic' : 'normal'}}`;
      }),
    ),
  );
  return rules.join('');
}

export async function rasterizeSvg(source: SVGSVGElement, width: number): Promise<HTMLCanvasElement> {
  const svg = source.cloneNode(true) as SVGSVGElement;
  const [viewWidth, viewHeight] = (svg.getAttribute('viewBox') ?? '0 0 630 880').split(' ').slice(2).map(Number);
  const height = Math.round((width * viewHeight) / viewWidth);
  svg.setAttribute('width', String(width));
  svg.setAttribute('height', String(height));
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

  await Promise.all(
    Array.from(svg.querySelectorAll('image')).map(async (image) => {
      const href = image.getAttribute('href');
      if (href && !href.startsWith('data:')) image.setAttribute('href', await toDataUrl(href));
    }),
  );

  const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  style.textContent = await fontFaceCss();
  svg.prepend(style);

  const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.decoding = 'async';
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d')?.drawImage(image, 0, 0, width, height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}
