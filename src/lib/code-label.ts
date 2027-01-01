const LABELS: Record<string, string> = {
  bash: 'Shell',
  csharp: 'C#',
  css: 'CSS',
  html: 'HTML',
  json: 'JSON',
  sql: 'SQL',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  xml: 'XML',
  yaml: 'YAML',
};

/** How a code block names its language; plain text gets no label. */
export function codeLabel(language?: string): string | undefined {
  if (!language || language === 'plaintext') return undefined;
  return LABELS[language] ?? language;
}
