/**
 * Languages and paths. English is the default and lives at the root;
 * German lives under /de/. Blog posts exist in English only, so a German
 * visitor on a post is sent to the German blog index when switching.
 */
export const LANGS = ['en', 'de'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** BCP 47 tags for <html lang> and hreflang, plus the date locale. */
export const LOCALE: Record<Lang, string> = { en: 'en-GB', de: 'de-DE' };

/** Paths that have a German version. Everything else is English only. */
const TRANSLATED = ['/', '/about/', '/blog/'];

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

export function langFromPath(pathname: string): Lang {
  return /^\/de(\/|$)/.test(pathname) ? 'de' : DEFAULT_LANG;
}

/** The path without its language prefix, always with a trailing slash. */
export function stripLang(pathname: string): string {
  return withSlash(pathname.replace(/^\/de(?=\/|$)/, '') || '/');
}

/** `path` (written without prefix, e.g. "/about/") as seen in `lang`. */
export function localizePath(path: string, lang: Lang): string {
  const bare = stripLang(path);
  if (lang === DEFAULT_LANG || !TRANSLATED.includes(bare)) return bare;
  return bare === '/' ? '/de/' : `/de${bare}`;
}

/** Whether `pathname` has a page in `lang`. */
export function hasTranslation(pathname: string, lang: Lang): boolean {
  return lang === DEFAULT_LANG || TRANSLATED.includes(stripLang(pathname));
}

/**
 * Where the language switch leads from `pathname`. Pages without a German
 * version (blog posts) fall back to the nearest translated page.
 */
export function switchPath(pathname: string, target: Lang): string {
  const bare = stripLang(pathname);
  if (hasTranslation(bare, target)) return localizePath(bare, target);
  return localizePath(bare.startsWith('/blog/') ? '/blog/' : '/', target);
}
