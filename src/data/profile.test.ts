import { describe, expect, it } from 'vitest';
import { getProfile } from './profile';

describe('projects', () => {
  const en = getProfile('en').projects;
  const de = getProfile('de').projects;

  it('lists the same projects with the same links and screenshots in both languages', () => {
    expect(de.map((p) => [p.url, p.linkLabel, p.screens])).toEqual(en.map((p) => [p.url, p.linkLabel, p.screens]));
  });

  it('links only to GitHub', () => {
    for (const { url } of en) {
      if (url) expect(url).toMatch(/^https:\/\/github\.com\/maik-hasler(\/|$)/);
    }
  });

  it('shows the Khaart screenshots and no others', () => {
    expect(en.filter((p) => p.screens).map((p) => [p.title, p.screens])).toEqual([['Khaart', 'khaart']]);
  });

  it('keeps the private Khaart repository unlinked', () => {
    expect(en.find((p) => p.title === 'Khaart')?.url).toBeUndefined();
  });
});
