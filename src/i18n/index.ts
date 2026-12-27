/**
 * Languages and paths. English is the default and lives at the root;
 * German lives under /de/. Blog posts are written in English only; under
 * /de/blog/<slug>/ they get a German frame (menu, back link, labels) and
 * point their canonical URL at the English page.
 */
export const LANGS = ['en', 'de'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** BCP 47 tags for <html lang> and hreflang, plus the date locale. */
export const LOCALE: Record<Lang, string> = { en: 'en-GB', de: 'de-DE' };

/** Paths that have a German version: home, the blog index, and every post (in a German frame). */
const TRANSLATED = ['/', '/blog/'];
const isTranslated = (bare: string) => TRANSLATED.includes(bare) || bare.startsWith('/blog/');

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

export function langFromPath(pathname: string): Lang {
  return /^\/de(\/|$)/.test(pathname) ? 'de' : DEFAULT_LANG;
}

/** The path without its language prefix, always with a trailing slash. */
export function stripLang(pathname: string): string {
  return withSlash(pathname.replace(/^\/de(?=\/|$)/, '') || '/');
}

/** `path` (written without prefix, e.g. "/blog/") as seen in `lang`. */
export function localizePath(path: string, lang: Lang): string {
  const bare = stripLang(path);
  if (lang === DEFAULT_LANG || !isTranslated(bare)) return bare;
  return bare === '/' ? '/de/' : `/de${bare}`;
}

/** Whether `pathname` has a page in `lang`. */
export function hasTranslation(pathname: string, lang: Lang): boolean {
  return lang === DEFAULT_LANG || isTranslated(stripLang(pathname));
}

/** Where the language switch leads from `pathname`; pages without a German version fall back to home. */
export function switchPath(pathname: string, target: Lang): string {
  const bare = stripLang(pathname);
  return localizePath(hasTranslation(bare, target) ? bare : '/', target);
}
