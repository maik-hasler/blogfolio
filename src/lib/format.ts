import { LOCALE, type Lang } from '../i18n';

/** Short date in the page's language, e.g. "26 Feb 2026" or "26. Feb. 2026". */
export function formatDate(date: Date, lang: Lang = 'en'): string {
  return date.toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'short', year: 'numeric' });
}
