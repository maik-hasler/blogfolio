import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MOTIFS } from './post-images.mjs';

const root = new URL('../', import.meta.url);
const posts = readdirSync(new URL('src/content/blog/', root)).map((file) => file.replace(/\.mdx?$/, ''));

describe('post images', () => {
  it.each(posts)('%s has a 1200×630 share image', (id) => {
    const file = new URL(`public/og/${id}.png`, root);
    expect(existsSync(file), 'run `npm run og` and commit the image').toBe(true);
    const png = readFileSync(file);
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  });

  it('has no motif for a post that is gone', () => {
    expect(Object.keys(MOTIFS).sort()).toEqual([...posts].sort());
  });
});
