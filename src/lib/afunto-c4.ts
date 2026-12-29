/**
 * Afunto as an explorable functional view, following arc42's building block
 * view: the business context, then the functional modules of the backend
 * and who uses them, then the parts of each module.
 *
 * The facts come from Afunto's own arc42 docs: the business context and the
 * Level 2 module table in docs/Architecture/src/05_building_block_view.adoc
 * (github.com/maik-hasler/afunto). Technology stays out on purpose; it is in
 * the docs. When Afunto's modules change, update this file from there.
 *
 * Pure data and string rendering, so the server renders the first view and
 * the client script swaps views with the same code.
 */

import { DE, type C4Translation } from './afunto-c4.de';

export type DiagramLang = 'en' | 'de';

/** person: a user role · own: a functional building block · system: Afunto as a whole */
export type NodeKind = 'person' | 'own' | 'system';
export type LevelId = string;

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

/** An empty label draws the arrow alone, where two boxes stand too close for text. */
export type C4Edge = [from: string, to: string, label: string];

export interface C4Level {
  id: LevelId;
  /** The level this one is opened from; the first level has none. */
  parent?: LevelId;
  crumb: string;
  /** Height of the 360-unit-wide view box. */
  h: number;
  boundary?: { x: number; y: number; w: number; h: number; title: string };
  nodes: C4Node[];
  edges: C4Edge[];
}

export const VIEW_WIDTH = 360;

/** One part of a module: title, short tag, one sentence. */
type Part = [title: string, tag: string, text: string];

/** A module's parts as a two-column grid inside the module's boundary. */
function moduleLevel(id: string, crumb: string, parts: Part[]): C4Level {
  const rows = Math.ceil(parts.length / 2);
  const top = 40;
  const step = 68;
  const boundaryH = rows * step + 40;
  return {
    id,
    parent: 'modules',
    crumb,
    h: boundaryH + 30,
    boundary: { x: 2, y: 14, w: 356, h: boundaryH, title: crumb },
    nodes: parts.map(([title, tech, text], i) => ({
      id: `${id}-${i}`,
      kind: 'own',
      x: i % 2 === 0 ? 12 : 186,
      y: top + Math.floor(i / 2) * step,
      w: 162,
      h: 52,
      title,
      tech,
      text,
    })),
    edges: [],
  };
}

const ROW1 = 112;
const ROW2 = 218;
const module = (id: string, x: number, y: number, title: string, tech: string, text: string): C4Node => ({
  id,
  kind: 'own',
  x,
  y,
  w: 104,
  h: 56,
  title,
  tech,
  text,
  drill: `module-${id}`,
});

export const LEVELS: C4Level[] = [
  {
    id: 'context',
    crumb: 'Afunto',
    h: 268,
    nodes: [
      { id: 'volunteer', kind: 'person', x: 6, y: 12, w: 108, h: 58, title: 'Volunteer', tech: 'Person', text: 'Looks for opportunities nearby and signs up for a single time slot.' },
      { id: 'organizer', kind: 'person', x: 126, y: 12, w: 108, h: 58, title: 'Organizer', tech: 'Person', text: 'Creates volunteer opportunities for their organization and manages the sign-ups.' },
      { id: 'admin', kind: 'person', x: 246, y: 12, w: 108, h: 58, title: 'Admin', tech: 'Person', text: 'Reviews abuse reports, disables or restores content, and administers users and organizations.' },
      { id: 'afunto', kind: 'system', x: 60, y: 160, w: 240, h: 92, title: 'Afunto', tech: 'Software system', text: 'Manages regional volunteer opportunities and sign-ups, and notifies volunteers and organizers in the app.', drill: 'modules' },
    ],
    edges: [
      ['volunteer', 'afunto', 'signs up'],
      ['organizer', 'afunto', 'posts'],
      ['admin', 'afunto', 'moderates'],
    ],
  },
  {
    id: 'modules',
    parent: 'context',
    crumb: 'Modules',
    h: 330,
    boundary: { x: 2, y: 86, w: 356, h: 230, title: 'Afunto' },
    nodes: [
      { id: 'volunteer', kind: 'person', x: 6, y: 10, w: 108, h: 44, title: 'Volunteer', tech: 'Person', text: 'Finds an opportunity, signs up for a time slot, and gets notified when something changes.' },
      { id: 'organizer', kind: 'person', x: 126, y: 10, w: 108, h: 44, title: 'Organizer', tech: 'Person', text: 'Publishes opportunities and runs their organization: members, invitations, sign-ups.' },
      { id: 'admin', kind: 'person', x: 246, y: 10, w: 108, h: 44, title: 'Admin', tech: 'Person', text: 'Works through the moderation queue and administers users.' },
      module('engagements', 8, ROW1, 'Engagements', 'sign-ups', 'Sign-up and withdrawal, confirmation and cancellation by the organizer, check-in, feedback, and calendar. Reads slot capacity from Opportunities.'),
      module('opportunities', 128, ROW1, 'Opportunities', 'post & publish', 'The lifecycle of a volunteer opportunity, from draft to published, with its time slots, categories, and check-in PINs.'),
      module('reports', 248, ROW1, 'Reports', 'moderation', 'Users report abuse of opportunities, organizations, or accounts; admins work through the reports in a queue.'),
      module('notifications', 8, ROW2, 'Notifications', 'in-app inbox', 'The in-app inbox. Notifications come from other modules’ domain events, so those modules never reference this one.'),
      module('organizations', 128, ROW2, 'Organizations', 'teams & invites', 'Organization profiles, memberships and roles, and invitations.'),
      module('users', 248, ROW2, 'Users', 'profiles & admin', 'Profiles, streaks, achievements, account deletion, and user administration for admins.'),
    ],
    edges: [
      ['volunteer', 'engagements', 'signs up'],
      ['organizer', 'opportunities', 'publishes'],
      ['admin', 'reports', 'moderates'],
      ['notifications', 'engagements', 'reacts to events'],
      ['engagements', 'opportunities', ''],
    ],
  },
  moduleLevel('module-opportunities', 'Opportunities', [
    ['Lifecycle', 'draft to published', 'An opportunity starts as a draft, gets published, and can be unpublished or cancelled.'],
    ['Time slots', 'incl. series', 'The concrete slots volunteers sign up for, including recurring series.'],
    ['Categories & tags', 'discovery', 'Categories and tags for the search.'],
    ['Banner images', 'media', 'A banner image for each opportunity.'],
    ['Check-in PINs', 'on site', 'The PIN volunteers use to check in on the day.'],
    ['Geocoding', 'addresses', 'Addresses are geocoded so an opportunity can be placed on the map.'],
  ]),
  moduleLevel('module-engagements', 'Engagements', [
    ['Sign-up', 'volunteer', 'A volunteer signs up for a time slot and can withdraw again.'],
    ['Confirmation', 'organizer', 'The organizer confirms or cancels a sign-up.'],
    ['Check-in', 'on site', 'The volunteer checks in on the day.'],
    ['Feedback', 'afterwards', 'Feedback once the engagement is over.'],
    ['Calendar', 'overview', 'Engagements in a calendar.'],
  ]),
  moduleLevel('module-reports', 'Reports', [
    ['Abuse reports', 'anyone', 'Reports against opportunities, organizations, and users.'],
    ['Moderation queue', 'admin', 'Where admins resolve reports by disabling or restoring content.'],
    ['Audit log', 'admin', 'Records what admins do; entries can be added but not changed. Its own module.'],
  ]),
  moduleLevel('module-notifications', 'Notifications', [
    ['From events', 'domain events', 'Notifications are created from domain events after a change is committed.'],
    ['Inbox', 'in-app', 'Each user’s notification inbox in the app.'],
    ['Read state', 'per message', 'Marking notifications as read, and deleting them.'],
    ['Retention', 'cleanup', 'Old notifications are removed after a retention period.'],
  ]),
  moduleLevel('module-organizations', 'Organizations', [
    ['Profiles', 'public page', 'The organization profile volunteers see.'],
    ['Memberships', 'roles', 'Who belongs to an organization, and in which role.'],
    ['Invitations', 'both sides', 'Organizers invite, resend, or dismiss; invitees accept or decline. The invitee side is its own small module.'],
    ['Dashboard', 'organizer', 'The layout of the organizer dashboard.'],
  ]),
  moduleLevel('module-users', 'Users', [
    ['Profiles', 'everyone', 'User profiles.'],
    ['Streaks', 'motivation', 'Streaks for regular volunteering.'],
    ['Achievements', 'badges', 'Milestone, streak, and hidden badges, awarded from domain events. Its own module.'],
    ['Account deletion', 'privacy', 'Users can delete their own account.'],
    ['User administration', 'admin', 'Admins manage user accounts.'],
  ]),
];

const TRANSLATIONS: Record<Exclude<DiagramLang, 'en'>, C4Translation> = { de: DE };

/** LEVELS with the text of `t` swapped in; geometry and links stay the same. */
export function translateLevels(levels: C4Level[], t: C4Translation): C4Level[] {
  const need = <T>(value: T | undefined, key: string): T => {
    if (value === undefined) throw new Error(`Afunto diagram: no translation for ${key}`);
    return value;
  };
  return levels.map((level) => ({
    ...level,
    crumb: need(t.crumbs[level.id], `crumb ${level.id}`),
    boundary: level.boundary && { ...level.boundary, title: need(t.boundaries[level.id], `boundary ${level.id}`) },
    nodes: level.nodes.map((node) => {
      const [title, tech, text] = need(t.nodes[`${level.id}/${node.id}`], `node ${level.id}/${node.id}`);
      return { ...node, title, tech, text };
    }),
    edges: level.edges.map(([from, to]) => [from, to, need(t.edges[`${level.id}/${from}>${to}`], `edge ${level.id}/${from}>${to}`)] as C4Edge),
  }));
}

const cache = new Map<DiagramLang, C4Level[]>([['en', LEVELS]]);

/** The diagram in one language. */
export function levelsFor(lang: DiagramLang): C4Level[] {
  let levels = cache.get(lang);
  if (!levels) {
    levels = translateLevels(LEVELS, TRANSLATIONS[lang as Exclude<DiagramLang, 'en'>]);
    cache.set(lang, levels);
  }
  return levels;
}

export function getLevel(id: LevelId, levels: C4Level[] = LEVELS): C4Level {
  const level = levels.find((l) => l.id === id);
  if (!level) throw new Error(`Unknown C4 level: ${id}`);
  return level;
}

/** The chain of levels from the first one down to `id`, for the breadcrumb. */
export function trail(id: LevelId, levels: C4Level[] = LEVELS): C4Level[] {
  const chain: C4Level[] = [];
  for (let level: C4Level | undefined = getLevel(id, levels); level; level = level.parent ? getLevel(level.parent, levels) : undefined) {
    if (chain.includes(level)) throw new Error(`C4 level ${id} has a parent cycle`);
    chain.unshift(level);
  }
  return chain;
}

/** The box in `level` that leads to `id`, directly or through a level in between. */
export function entryTo(id: LevelId, level: C4Level, levels: C4Level[] = LEVELS): C4Node | undefined {
  const path = trail(id, levels).map((l) => l.id);
  return level.nodes.find((node) => node.drill && path.includes(node.drill));
}

/** What a level is about: the sentence of the box that opens it. The first level has none. */
export function levelIntro(id: LevelId, levels: C4Level[] = LEVELS): string | undefined {
  const { parent } = getLevel(id, levels);
  return parent ? entryTo(id, getLevel(parent, levels), levels)?.text : undefined;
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

const A11Y = {
  en: { opens: ', opens the next level', view: (crumb: string) => `${crumb}: architecture view` },
  de: { opens: ', öffnet die nächste Ebene', view: (crumb: string) => `${crumb}: Architektursicht` },
} satisfies Record<DiagramLang, unknown>;

function nodeSvg(n: C4Node, lang: DiagramLang): string {
  const [cx] = center(n);
  const titleY = n.y + n.h / 2 - 1;
  const shape = `<rect class="c4-shape" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.kind === 'system' ? 14 : 10}"/>`;
  // Small boxes get a smaller icon tucked into the corner, so it stays clear of the title.
  const [inset, size] = n.h <= 60 ? [7, 7] : [10, 9];
  const drill = n.drill
    ? `<path class="c4-drill" aria-hidden="true" d="M${n.x + n.w - inset - size} ${n.y + inset}h${size}v${size}M${n.x + n.w - inset} ${n.y + inset}l${-size * 0.78} ${size * 0.78}"/>`
    : '';
  const action = n.drill ? A11Y[lang].opens : '';
  return `<g class="c4-node c4-node--${n.kind}" data-node="${n.id}" tabindex="0" role="button" aria-label="${esc(`${n.title}, ${n.tech}${action}`)}">${shape}<text class="c4-title" x="${cx}" y="${titleY}" text-anchor="middle">${esc(n.title)}</text><text class="c4-tech" x="${cx}" y="${titleY + 15}" text-anchor="middle">${esc(n.tech)}</text>${drill}</g>`;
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
  const text = label && `<text class="c4-label" x="${n1(lx)}" y="${n1(ly)}" text-anchor="${g.vertical ? 'start' : 'middle'}">${esc(label)}</text>`;
  return `<g class="c4-edge" data-from="${from}" data-to="${to}"><path class="c4-line" d="${d}" marker-end="url(#c4-arrow)"/><path class="c4-flow" d="${d}" pathLength="100" style="animation-delay:-${delay}s, 7.8s"/>${text}</g>`;
}

/** The whole level as an SVG string, 360 units wide. */
export function renderLevel(level: C4Level, lang: DiagramLang = 'en'): string {
  const b = level.boundary;
  const boundary = b
    ? `<g class="c4-boundary"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="16"/><text x="${b.x + b.w - 12}" y="${b.y + b.h - 10}" text-anchor="end">${esc(b.title)}</text></g>`
    : '';
  const edges = level.edges.map((e, i) => edgeSvg(level, e, i)).join('');
  return `<svg class="c4-svg" viewBox="0 0 ${VIEW_WIDTH} ${level.h}" role="group" aria-label="${esc(A11Y[lang].view(level.crumb))}"><defs><marker id="c4-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1L9 5L0 9z"/></marker></defs>${boundary}${edges}${level.nodes.map((n) => nodeSvg(n, lang)).join('')}</svg>`;
}
