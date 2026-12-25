/**
 * Afunto as a three-level C4 diagram (context, containers, components).
 *
 * The facts come from Afunto's own arc42 docs: the PlantUML views in
 * docs/Architecture/images/ and the ADRs in github.com/maik-hasler/afunto.
 * When Afunto's architecture changes, update this file from there.
 *
 * Pure data and string rendering, so the server renders the first view and
 * the client script swaps views with the same code.
 */

/** person: a user role · own: code written for Afunto · ext: third party · db: third-party store · system: Afunto as a whole */
export type NodeKind = 'person' | 'own' | 'ext' | 'db' | 'system';
export type LevelId = 'context' | 'containers' | 'components';

export interface C4Node {
  id: string;
  kind: NodeKind;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  tech: string;
  text: string;
  /** Tapping this box opens that level. */
  drill?: LevelId;
}

export type C4Edge = [from: string, to: string, label: string];

export interface C4Level {
  id: LevelId;
  crumb: string;
  caption: string;
  /** Height of the 360-unit-wide view box. */
  h: number;
  boundary?: { x: number; y: number; w: number; h: number; title: string };
  nodes: C4Node[];
  edges: C4Edge[];
}

export const VIEW_WIDTH = 360;

export const LEVELS: C4Level[] = [
  {
    id: 'context',
    crumb: 'Afunto',
    caption: 'Tap Afunto to look inside.',
    h: 300,
    nodes: [
      { id: 'volunteer', kind: 'person', x: 6, y: 22, w: 108, h: 58, title: 'Volunteer', tech: 'Person', text: 'Looks for regional opportunities and signs up for exactly the time slot that fits. Not every week, just now and then.' },
      { id: 'organizer', kind: 'person', x: 126, y: 22, w: 108, h: 58, title: 'Organizer', tech: 'Person', text: 'Posts opportunities with real time slots for their organization and manages the sign-ups.' },
      { id: 'admin', kind: 'person', x: 246, y: 22, w: 108, h: 58, title: 'Admin', tech: 'Person', text: 'Reviews abuse reports, disables or restores content, and administers users and organizations.' },
      { id: 'afunto', kind: 'system', x: 60, y: 172, w: 240, h: 92, title: 'Afunto', tech: 'Software system', text: 'Manages regional volunteer opportunities and registrations, and notifies volunteers and organizers in the app.', drill: 'containers' },
    ],
    edges: [
      ['volunteer', 'afunto', 'signs up'],
      ['organizer', 'afunto', 'posts'],
      ['admin', 'afunto', 'moderates'],
    ],
  },
  {
    id: 'containers',
    crumb: 'Inside Afunto',
    caption: 'Blue boxes are code written for Afunto. Tap the Backend API to go deeper.',
    h: 520,
    boundary: { x: 6, y: 104, w: 348, h: 288, title: 'Afunto' },
    nodes: [
      { id: 'users', kind: 'person', x: 16, y: 24, w: 130, h: 52, title: 'Users', tech: 'Person', text: 'Volunteers, organizers, and platform admins. They all use the same web app.' },
      { id: 'smtp', kind: 'ext', x: 214, y: 20, w: 130, h: 52, title: 'SMTP server', tech: 'Mail', text: 'Verification and password-reset mails. Only Keycloak sends mail; the backend never does (ADR 15).' },
      { id: 'spa', kind: 'own', x: 16, y: 132, w: 130, h: 66, title: 'Web app', tech: 'React 19 · Vite', text: 'Single-page app for all three roles. Handles the OIDC login. Its API client is generated from the backend’s OpenAPI spec and never edited by hand.' },
      { id: 'keycloak', kind: 'ext', x: 214, y: 132, w: 130, h: 66, title: 'Keycloak', tech: 'Identity · 3rd party', text: 'Authentication via OIDC. Manages users, roles, and organizations, and issues signed JWT access tokens.' },
      { id: 'api', kind: 'own', x: 16, y: 300, w: 130, h: 66, title: 'Backend API', tech: '.NET 10 · Minimal API', text: 'The business logic behind a versioned REST API. Clean Architecture, CQRS-style handlers, and a transactional outbox for domain events.', drill: 'components' },
      { id: 'db', kind: 'db', x: 214, y: 296, w: 130, h: 74, title: 'PostgreSQL 18', tech: 'Database · 3rd party', text: 'Opportunities, organizations, engagements, and user associations. Keycloak keeps its realm data here too.' },
      { id: 's3', kind: 'ext', x: 6, y: 440, w: 166, h: 52, title: 'Object storage', tech: 'RustFS · S3 API', text: 'Avatars, organization logos, and opportunity banners.' },
      { id: 'osm', kind: 'ext', x: 188, y: 440, w: 166, h: 52, title: 'OpenStreetMap', tech: 'Nominatim · tiles', text: 'Geocoding and map tiles. Every request goes through the backend, so OpenStreetMap only ever sees the server’s IP, never a visitor’s (ADR 5).' },
    ],
    edges: [
      ['users', 'spa', 'uses'],
      ['spa', 'keycloak', 'OIDC + PKCE'],
      ['spa', 'api', 'REST · JWT'],
      ['api', 'keycloak', 'JWKS'],
      ['keycloak', 'smtp', 'mail'],
      ['keycloak', 'db', 'realm data'],
      ['api', 'db', 'EF Core'],
      ['api', 's3', 'assets'],
      ['api', 'osm', 'proxies'],
    ],
  },
  {
    id: 'components',
    crumb: 'Inside the API',
    caption: 'Every module is built like this one. Dependencies point inward.',
    h: 470,
    boundary: { x: 6, y: 26, w: 348, h: 430, title: 'Backend API · Volunteer Opportunities module' },
    nodes: [
      { id: 'endpoint', kind: 'own', x: 16, y: 52, w: 130, h: 60, title: 'Endpoint', tech: 'Api · per feature', text: 'One Minimal API endpoint per feature, with its request and response records. Binds and validates the payload, then dispatches.' },
      { id: 'shared', kind: 'ext', x: 214, y: 52, w: 130, h: 60, title: 'Shared kernel', tech: 'Application/Common', text: 'ISender dispatch, pipeline behaviors for transactions and slow-request logging, Result and Error types, pagination.' },
      { id: 'handler', kind: 'own', x: 16, y: 166, w: 130, h: 60, title: 'Handler', tech: 'Command / query', text: 'One handler per feature. Enforces authorization and use-case rules, orchestrates the aggregate, and returns Result<T> instead of throwing.' },
      { id: 'port', kind: 'own', x: 214, y: 166, w: 130, h: 60, title: 'Read repository', tech: 'Application · port', text: 'IVolunteerOpportunityReadRepository, the interface that queries read through.' },
      { id: 'aggregate', kind: 'own', x: 16, y: 280, w: 130, h: 60, title: 'Aggregate', tech: 'Domain', text: 'VolunteerOpportunity with TimeSlot and Address. Business invariants and state transitions live here, and it raises domain events.' },
      { id: 'infra', kind: 'own', x: 214, y: 280, w: 130, h: 60, title: 'Repository', tech: 'Infrastructure', text: 'The EF Core implementation of the ports, entity configurations, migrations, and the geocoding adapter.' },
      { id: 'modules', kind: 'ext', x: 16, y: 382, w: 130, h: 54, title: 'Other modules', tech: 'Notifications etc.', text: 'Notifications and Achievements subscribe to this module’s domain events, delivered through the transactional outbox.' },
    ],
    edges: [
      ['endpoint', 'shared', 'dispatches'],
      ['shared', 'handler', 'routes to'],
      ['handler', 'port', 'queries'],
      ['handler', 'aggregate', 'modifies'],
      ['infra', 'port', 'implements'],
      ['infra', 'aggregate', 'persists'],
      ['aggregate', 'modules', 'events'],
    ],
  },
];

export function getLevel(id: LevelId): C4Level {
  const level = LEVELS.find((l) => l.id === id);
  if (!level) throw new Error(`Unknown C4 level: ${id}`);
  return level;
}

// --- Geometry ----------------------------------------------------------------

type Point = [number, number];
type Box = Pick<C4Node, 'x' | 'y' | 'w' | 'h'>;

export const center = (n: Box): Point => [n.x + n.w / 2, n.y + n.h / 2];

/** Where the ray from `from` towards `toward` leaves the box `n` centred on `from`. */
function exitPoint(n: Box, from: Point, toward: Point): Point {
  const dx = toward[0] - from[0];
  const dy = toward[1] - from[1];
  const sx = dx ? n.w / 2 / Math.abs(dx) : Infinity;
  const sy = dy ? n.h / 2 / Math.abs(dy) : Infinity;
  const s = Math.min(sx, sy);
  return [from[0] + dx * s, from[1] + dy * s];
}

export interface EdgeGeometry {
  start: Point;
  end: Point;
  mid: Point;
  /** Mostly vertical, so the label sits beside the line instead of on it. */
  vertical: boolean;
}

/**
 * A straight line between two boxes, clipped to both outlines. Boxes that
 * share a column or a row get an axis-aligned line through their overlap.
 */
export function edgeGeometry(a: Box, b: Box): EdgeGeometry {
  let ca = center(a);
  let cb = center(b);
  const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  if (overlapX > 20) {
    const x = Math.max(a.x, b.x) + overlapX / 2;
    ca = [x, ca[1]];
    cb = [x, cb[1]];
  } else if (overlapY > 20) {
    const y = Math.max(a.y, b.y) + overlapY / 2;
    ca = [ca[0], y];
    cb = [cb[0], y];
  }
  const s = exitPoint(a, ca, cb);
  const e = exitPoint(b, cb, ca);
  const len = Math.hypot(e[0] - s[0], e[1] - s[1]);
  const ux = (e[0] - s[0]) / len;
  const uy = (e[1] - s[1]) / len;
  const start: Point = [s[0] + ux * 3, s[1] + uy * 3];
  const end: Point = [e[0] - ux * 5, e[1] - uy * 5];
  return { start, end, mid: [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2], vertical: Math.abs(ux) < 0.3 };
}

// --- Rendering ---------------------------------------------------------------------

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);
const n1 = (v: number) => v.toFixed(1);

function nodeSvg(n: C4Node): string {
  const [cx] = center(n);
  const titleY = n.y + n.h / 2 - 1 + (n.kind === 'db' ? 5 : 0);
  const shape = n.kind === 'db'
    ? `<path class="c4-shape" d="M${n.x} ${n.y + 9} a${n.w / 2} 9 0 0 1 ${n.w} 0 v${n.h - 18} a${n.w / 2} 9 0 0 1 ${-n.w} 0 z"/><path class="c4-lid" d="M${n.x} ${n.y + 9} a${n.w / 2} 9 0 0 0 ${n.w} 0"/>`
    : `<rect class="c4-shape" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.kind === 'system' ? 14 : 10}"/>`;
  const head = n.kind === 'person' ? `<circle class="c4-head" cx="${cx}" cy="${n.y}" r="10"/>` : '';
  const drill = n.drill
    ? `<g class="c4-drill" aria-hidden="true"><circle cx="${n.x + n.w - 14}" cy="${n.y + 14}" r="8"/><path d="M${n.x + n.w - 17} ${n.y + 14}h6M${n.x + n.w - 14} ${n.y + 11}v6"/></g>`
    : '';
  const action = n.drill ? `, opens the next level` : '';
  return `<g class="c4-node c4-node--${n.kind}" data-node="${n.id}" tabindex="0" role="button" aria-label="${esc(`${n.title}, ${n.tech}${action}`)}">${shape}${head}<text class="c4-title" x="${cx}" y="${titleY}" text-anchor="middle">${esc(n.title)}</text><text class="c4-tech" x="${cx}" y="${titleY + 15}" text-anchor="middle">${esc(n.tech)}</text>${drill}</g>`;
}

function edgeSvg(level: C4Level, [from, to, label]: C4Edge, index: number): string {
  const a = level.nodes.find((n) => n.id === from);
  const b = level.nodes.find((n) => n.id === to);
  if (!a || !b) throw new Error(`Edge ${from} → ${to} in ${level.id} points at a missing node`);
  const g = edgeGeometry(a, b);
  const d = `M${n1(g.start[0])} ${n1(g.start[1])}L${n1(g.end[0])} ${n1(g.end[1])}`;
  const lx = g.vertical ? g.mid[0] + 5 : g.mid[0];
  const ly = g.vertical ? g.mid[1] + 3.5 : g.mid[1] - 4;
  const delay = ((index * 0.37) % 2.6).toFixed(2);
  return `<g class="c4-edge" data-from="${from}" data-to="${to}"><path class="c4-line" d="${d}" pathLength="100" marker-end="url(#c4-arrow)"/><path class="c4-flow" d="${d}" pathLength="100" style="animation-delay:-${delay}s"/><text class="c4-label" x="${n1(lx)}" y="${n1(ly)}" text-anchor="${g.vertical ? 'start' : 'middle'}">${esc(label)}</text></g>`;
}

/** The whole level as an SVG string, 360 units wide. */
export function renderLevel(level: C4Level): string {
  const b = level.boundary;
  const boundary = b
    ? `<g class="c4-boundary"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="16"/><text x="${b.x + 12}" y="${b.y + b.h - 10}">${esc(b.title)}</text></g>`
    : '';
  const edges = level.edges.map((e, i) => edgeSvg(level, e, i)).join('');
  return `<svg class="c4-svg" viewBox="0 0 ${VIEW_WIDTH} ${level.h}" role="group" aria-label="${esc(`${level.crumb}: C4 ${level.id} view`)}"><defs><marker id="c4-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1L9 5L0 9z"/></marker></defs>${boundary}${edges}${level.nodes.map(nodeSvg).join('')}</svg>`;
}
