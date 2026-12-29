import { describe, expect, it } from 'vitest';
import { LEVELS, VIEW_WIDTH, edgeGeometry, entryTo, getLevel, levelIntro, levelsFor, renderLevel, trail, translateLevels, type C4Node } from './afunto-c4';
import { DE } from './afunto-c4.de';

const overlaps = (a: C4Node, b: C4Node) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

describe.each(LEVELS)('level $id', (level) => {
  const ids = level.nodes.map((n) => n.id);

  it('has unique node ids', () => {
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('stays simple: at most nine boxes and five arrows', () => {
    expect(level.nodes.length).toBeLessThanOrEqual(9);
    expect(level.edges.length).toBeLessThanOrEqual(5);
  });

  it('only connects nodes that exist', () => {
    for (const [from, to] of level.edges) {
      expect(ids).toContain(from);
      expect(ids).toContain(to);
      expect(from).not.toBe(to);
    }
  });

  it('keeps every box inside the view box', () => {
    for (const n of level.nodes) {
      expect(n.x).toBeGreaterThanOrEqual(0);
      expect(n.x + n.w).toBeLessThanOrEqual(VIEW_WIDTH);
      expect(n.y).toBeGreaterThanOrEqual(0);
      expect(n.y + n.h).toBeLessThanOrEqual(level.h);
    }
  });

  it('never stacks boxes on top of each other', () => {
    for (const [i, a] of level.nodes.entries()) {
      for (const b of level.nodes.slice(i + 1)) expect(overlaps(a, b), `${a.id} overlaps ${b.id}`).toBe(false);
    }
  });

  it('only drills into its own child levels', () => {
    for (const n of level.nodes.filter((node) => node.drill)) {
      expect(getLevel(n.drill!).parent).toBe(level.id);
    }
  });

  it('renders every node and edge', () => {
    const svg = renderLevel(level);
    for (const id of ids) expect(svg).toContain(`data-node="${id}"`);
    expect(svg.match(/class="c4-edge"/g) ?? []).toHaveLength(level.edges.length);
  });
});

describe('navigation', () => {
  it('reaches every level from the first one by drilling', () => {
    const reached = new Set([LEVELS[0].id]);
    for (const level of LEVELS) for (const n of level.nodes) if (n.drill) reached.add(n.drill);
    expect([...reached].sort()).toEqual(LEVELS.map((l) => l.id).sort());
  });

  it('builds the breadcrumb from the first level down', () => {
    expect(trail('context').map((l) => l.id)).toEqual(['context']);
    expect(trail('module-reports').map((l) => l.id)).toEqual(['context', 'modules', 'module-reports']);
  });

  it('gives every level but the first a parent that exists', () => {
    const [first, ...rest] = LEVELS;
    expect(first.parent).toBeUndefined();
    for (const level of rest) expect(() => getLevel(level.parent!)).not.toThrow();
  });

  it('opens one level per functional module', () => {
    const modules = getLevel('modules').nodes.filter((n) => n.kind === 'own');
    expect(modules.length).toBeGreaterThan(0);
    for (const m of modules) expect(m.drill).toBe(`module-${m.id}`);
  });

  it('introduces every deeper level with the sentence of the box that opens it', () => {
    expect(levelIntro('context')).toBeUndefined();
    expect(levelIntro('module-notifications')).toBe(getLevel('modules').nodes.find((n) => n.id === 'notifications')!.text);
    for (const level of LEVELS.slice(1)) expect(levelIntro(level.id), level.id).toBeTruthy();
  });

  it('finds the box to return to, also across two levels', () => {
    expect(entryTo('module-reports', getLevel('modules'))?.id).toBe('reports');
    expect(entryTo('module-reports', getLevel('context'))?.id).toBe('afunto');
    expect(entryTo('context', getLevel('modules'))).toBeUndefined();
  });

  it('throws for an unknown level', () => {
    expect(() => getLevel('deployment')).toThrow(/Unknown C4 level/);
  });
});

describe('edgeGeometry', () => {
  const box = (x: number, y: number) => ({ x, y, w: 100, h: 50 });

  it('draws a vertical line between boxes in one column', () => {
    const g = edgeGeometry(box(0, 0), box(0, 200));
    expect(g.vertical).toBe(true);
    expect(g.start[0]).toBe(g.end[0]);
    expect(g.start[1]).toBeGreaterThanOrEqual(50);
    expect(g.end[1]).toBeLessThanOrEqual(200);
  });

  it('draws a horizontal line between boxes in one row', () => {
    const g = edgeGeometry(box(0, 0), box(200, 10));
    expect(g.vertical).toBe(false);
    expect(g.start[1]).toBe(g.end[1]);
    expect(g.start[0]).toBeGreaterThanOrEqual(100);
    expect(g.end[0]).toBeLessThanOrEqual(200);
  });

  it('starts and ends outside both boxes on a diagonal', () => {
    const a = box(0, 0);
    const b = box(250, 200);
    const g = edgeGeometry(a, b);
    const inside = (p: [number, number], r: typeof a) => p[0] > r.x && p[0] < r.x + r.w && p[1] > r.y && p[1] < r.y + r.h;
    expect(inside(g.start, a)).toBe(false);
    expect(inside(g.end, b)).toBe(false);
  });
});

describe('renderLevel', () => {
  it('escapes text', () => {
    const svg = renderLevel({ id: 'context', crumb: 'A & B', h: 100, nodes: [{ id: 'x', kind: 'own', x: 0, y: 0, w: 50, h: 50, title: '<b>', tech: 'T', text: '' }], edges: [] });
    expect(svg).toContain('&lt;b&gt;');
    expect(svg).toContain('A &amp; B');
    expect(svg).not.toContain('<b>');
  });

  it('gives every data dot a delay for both animations, so the fade waits for three rounds', () => {
    for (const level of LEVELS) {
      const delays = [...renderLevel(level).matchAll(/class="c4-flow"[^>]*style="animation-delay:([^"]*)"/g)].map((m) => m[1]);
      expect(delays).toHaveLength(level.edges.length);
      for (const delay of delays) expect(delay).toMatch(/^-\d+(\.\d+)?s, 7\.8s$/);
    }
  });

  it('leaves out the text of an arrow without a label', () => {
    const svg = renderLevel(getLevel('modules'));
    expect(svg).toContain('data-from="engagements" data-to="opportunities"');
    expect(svg).not.toMatch(/<text class="c4-label"[^>]*><\/text>/);
  });

  it('names a view by its breadcrumb only, without internal ids', () => {
    const svg = renderLevel(getLevel('modules'));
    expect(svg).toMatch(/aria-label="[^"]+: architecture view"/);
    expect(svg).not.toContain('modules view');
  });

  it('keeps the drill icon of a small box inside its top-right corner', () => {
    const node: C4Node = { id: 'm', kind: 'own', x: 0, y: 0, w: 104, h: 56, title: 'T', tech: 't', text: '', drill: 'context' };
    const svg = renderLevel({ id: 'context', crumb: 'C', h: 100, nodes: [node], edges: [] });
    expect(svg).toContain('d="M90 7h7v7');
  });
});

describe('German diagram', () => {
  const de = levelsFor('de');

  it('translates every box, arrow, and level', () => {
    expect(() => translateLevels(LEVELS, DE)).not.toThrow();
    for (const [i, level] of de.entries()) {
      const en = LEVELS[i];
      expect(level.crumb).toBeTruthy();
      for (const [j, node] of level.nodes.entries()) {
        expect(node.text, `${level.id}/${node.id}`).not.toBe(en.nodes[j].text);
      }
    }
  });

  it('keeps ids, geometry, and links of the English data', () => {
    const shape = (levels: typeof LEVELS) =>
      levels.map((l) => [l.id, l.parent, l.h, l.nodes.map((n) => [n.id, n.kind, n.x, n.y, n.w, n.h, n.drill]), l.edges.map(([f, t]) => [f, t])]);
    expect(shape(de)).toEqual(shape(LEVELS));
  });

  it('has no entries for boxes that no longer exist', () => {
    const keys = new Set(LEVELS.flatMap((l) => l.nodes.map((n) => `${l.id}/${n.id}`)));
    for (const key of Object.keys(DE.nodes)) expect(keys, key).toContain(key);
  });

  it('renders German labels for screen readers', () => {
    const svg = renderLevel(getLevel('context', de), 'de');
    expect(svg).toContain('öffnet die nächste Ebene');
    expect(svg).toContain('Freiwillige');
  });

  it('builds the breadcrumb from the German levels', () => {
    expect(trail('module-reports', de).map((l) => l.crumb)).toEqual(['Afunto', 'Module', 'Meldungen']);
  });
});
