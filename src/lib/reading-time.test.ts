import { describe, expect, it } from 'vitest';
import { readingMinutes } from './reading-time';

const words = (n: number) => Array.from({ length: n }, () => 'word').join(' ');

describe('readingMinutes', () => {
  it('counts 200 words a minute, rounded', () => {
    expect(readingMinutes(words(400))).toBe(2);
    expect(readingMinutes(words(520))).toBe(3);
  });

  it('never goes below one minute', () => {
    expect(readingMinutes('')).toBe(1);
    expect(readingMinutes(undefined)).toBe(1);
    expect(readingMinutes('Short.')).toBe(1);
  });

  it('ignores imports, tags, and Markdown signs', () => {
    const noise = `import A from '../a.astro';\n\n<A file="b.puml" alt="${words(300)}" />\n\n| - | - |\n${'- \n'.repeat(300)}`;
    expect(readingMinutes(noise + words(200))).toBe(1);
  });
});
