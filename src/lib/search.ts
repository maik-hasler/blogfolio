/** What the search dialog knows about a post. */
export interface SearchEntry {
  url: string;
  title: string;
  description: string;
  /** Tags, section headings, and keywords; searched, but not shown. */
  terms: string[];
}

/** The section headings of a Markdown source, without those inside code blocks. */
export function markdownHeadings(source = ''): string[] {
  const prose = source.replace(/^(```|~~~)[\s\S]*?^\1/gm, '');
  return [...prose.matchAll(/^#{1,6}\s+(.+?)\s*$/gm)].map((match) => match[1]);
}

/** Entries that contain every word of the query somewhere. An empty query finds all of them. */
export function searchPosts<T extends Omit<SearchEntry, 'url'>>(entries: T[], query: string): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return entries.filter((entry) => {
    const text = [entry.title, entry.description, ...entry.terms].join('\n').toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
