import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { diagramNames, sourceHash, stamp, stampedHash, staleDiagrams } from './diagrams.mjs';

const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="10"><g/></svg>';

describe('diagram stamps', () => {
  it('ignores line endings when hashing a source', () => {
    expect(sourceHash('@startuml\r\nA -> B\r\n@enduml')).toBe(sourceHash('@startuml\nA -> B\n@enduml'));
  });

  it('stamps right after the opening tag and reads the stamp back', () => {
    const stamped = stamp(svg, 'a'.repeat(64));
    expect(stamped.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="10"><!-- source-sha256: ')).toBe(true);
    expect(stampedHash(stamped)).toBe('a'.repeat(64));
  });

  it('replaces an old stamp instead of adding a second one', () => {
    const twice = stamp(stamp(svg, 'a'.repeat(64)), 'b'.repeat(64));
    expect(twice.match(/source-sha256/g)).toHaveLength(1);
    expect(stampedHash(twice)).toBe('b'.repeat(64));
  });

  it('reports missing and outdated SVGs', () => {
    const dir = mkdtempSync(join(tmpdir(), 'diagrams-'));
    writeFileSync(join(dir, 'fresh.puml'), 'A');
    writeFileSync(join(dir, 'fresh.svg'), stamp(svg, sourceHash('A')));
    writeFileSync(join(dir, 'old.puml'), 'B');
    writeFileSync(join(dir, 'old.svg'), stamp(svg, sourceHash('previous B')));
    writeFileSync(join(dir, 'missing.puml'), 'C');
    expect(staleDiagrams(dir)).toEqual(['missing', 'old']);
  });
});

describe('committed diagrams', () => {
  it('has an up-to-date SVG for every PlantUML source', () => {
    expect(diagramNames().length).toBeGreaterThan(0);
    expect(staleDiagrams()).toEqual([]);
  });
});
