import { describe, expect, it } from 'vitest';
import { getProfile } from './profile';

describe('projects', () => {
  const en = getProfile('en').projects;
  const de = getProfile('de').projects;

  it('lists the same projects with the same links in both languages', () => {
    expect(de.map((p) => [p.url, p.linkLabel])).toEqual(en.map((p) => [p.url, p.linkLabel]));
  });

  it('links only to GitHub', () => {
    for (const { url } of en) {
      if (url) expect(url).toMatch(/^https:\/\/github\.com\/maik-hasler(\/|$)/);
    }
  });

  it('keeps the private Khaart repository unlinked', () => {
    expect(en.find((p) => p.title === 'Khaart')?.url).toBeUndefined();
  });
});
