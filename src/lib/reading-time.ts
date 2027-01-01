const WORDS_PER_MINUTE = 200;

/** Minutes to read a post's Markdown source, code included, never less than one. */
export function readingMinutes(source = ''): number {
  const words = source
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    // Table pipes, list markers, and lone braces are not words.
    .filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
