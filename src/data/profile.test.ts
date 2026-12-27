import { describe, expect, it } from 'vitest';
import { getProfile } from './profile';

describe('projects', () => {
  const en = getProfile('en').projects;
  const de = getProfile('de').projects;

  it('lists the same projects with the same links in both languages', () => {
    expect(de.map((p) => [p.stack, p.url])).toEqual(en.map((p) => [p.stack, p.url]));
  });

  it('links only to public repositories on GitHub', () => {
    for (const { url } of en) {
      if (url) expect(url).toMatch(/^https:\/\/github\.com\/maik-hasler\//);
    }
  });

  it('keeps the private Khaart repository unlinked', () => {
    expect(en.find((p) => p.title === 'Khaart')?.url).toBeUndefined();
  });
});
