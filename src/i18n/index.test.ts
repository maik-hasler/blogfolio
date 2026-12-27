import { describe, expect, it } from 'vitest';
import { hasTranslation, langFromPath, localizePath, stripLang, switchPath } from './index';

describe('langFromPath', () => {
  it('reads German from the /de prefix', () => {
    expect(langFromPath('/de/')).toBe('de');
    expect(langFromPath('/de')).toBe('de');
    expect(langFromPath('/de/about/')).toBe('de');
  });
  it('defaults to English, also for look-alike paths', () => {
    expect(langFromPath('/')).toBe('en');
    expect(langFromPath('/blog/design-notes/')).toBe('en');
    expect(langFromPath('/developer/')).toBe('en');
  });
});

describe('stripLang', () => {
  it('removes the prefix and normalises the trailing slash', () => {
    expect(stripLang('/de')).toBe('/');
    expect(stripLang('/de/about')).toBe('/about/');
    expect(stripLang('/about')).toBe('/about/');
    expect(stripLang('/developer/')).toBe('/developer/');
  });
});

describe('localizePath', () => {
  it('prefixes translated pages for German', () => {
    expect(localizePath('/', 'de')).toBe('/de/');
    expect(localizePath('/about/', 'de')).toBe('/de/about/');
    expect(localizePath('/blog/', 'de')).toBe('/de/blog/');
  });
  it('keeps English and untranslated pages unprefixed', () => {
    expect(localizePath('/about/', 'en')).toBe('/about/');
    expect(localizePath('/de/about/', 'en')).toBe('/about/');
    expect(localizePath('/blog/some-post/', 'de')).toBe('/blog/some-post/');
  });
});

describe('switchPath', () => {
  it('swaps between the two versions of a page', () => {
    expect(switchPath('/about/', 'de')).toBe('/de/about/');
    expect(switchPath('/de/about/', 'en')).toBe('/about/');
    expect(switchPath('/de/', 'en')).toBe('/');
  });
  it('sends German visitors on an English-only post to the German blog index', () => {
    expect(switchPath('/blog/some-post/', 'de')).toBe('/de/blog/');
    expect(switchPath('/blog/some-post/', 'en')).toBe('/blog/some-post/');
  });
  it('falls back to the German home for other untranslated pages', () => {
    expect(switchPath('/404/', 'de')).toBe('/de/');
  });
});

describe('hasTranslation', () => {
  it('knows which pages exist in German', () => {
    expect(hasTranslation('/de/blog/', 'de')).toBe(true);
    expect(hasTranslation('/blog/a-post/', 'de')).toBe(false);
    expect(hasTranslation('/blog/a-post/', 'en')).toBe(true);
  });
});

describe('useTranslations', () => {
  it('returns the string for each language and fills placeholders', async () => {
    const { useTranslations } = await import('./ui');
    expect(useTranslations('en')('nav.about')).toBe('About');
    expect(useTranslations('de')('nav.about')).toBe('Über mich');
    expect(useTranslations('de')('blog.lede', { n: 5 })).toMatch(/^5 Artikel/);
  });
  it('leaves unknown placeholders visible instead of dropping them', async () => {
    const { useTranslations } = await import('./ui');
    expect(useTranslations('en')('search.count')).toContain('{n}');
  });
});
