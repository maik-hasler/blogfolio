/**
 * Generates public/og/<post>.png (1200×630), the image a shared link to a
 * post shows: its title and one motif taken from the post itself.
 *
 * Run: npm run og   (see scripts/og-image.mjs for the Playwright setup).
 * A new post needs a motif here; a test fails while its image is missing.
 */
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);
const postsDir = new URL('src/content/blog/', root);

const INK = '#1c1b19';
const MUTED = '#6f6a62';
const BLUE = '#2f63d0';
const PAPER = '#f4f2ed';

/** The idea of the post in two lines: how it was, and what the post does instead. */
const beforeAfter = (before, after) => `<pre><span class="before">${before}</span>\n${after}</pre>`;

const box = (x, width, label, highlighted = false) => `
  <rect x="${x}" y="50" width="${width}" height="96" rx="16" fill="${highlighted ? BLUE : '#fffdf9'}" stroke="${highlighted ? BLUE : INK}" stroke-width="2.5"/>
  <text x="${x + width / 2}" y="109" text-anchor="middle" class="label" fill="${highlighted ? '#fff' : INK}">${label}</text>`;

const drawing = (content) => `
  <svg width="1040" height="170" viewBox="0 0 1040 170">
    <defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${MUTED}"/></marker></defs>
    ${content}
  </svg>`;

const arrow = (from, to, label) => `
  <path d="M${from} 98H${to - 4}" stroke="${MUTED}" stroke-width="3" marker-end="url(#arrow)"/>
  <text x="${(from + to) / 2}" y="80" text-anchor="middle" class="note">${label}</text>`;

/** Post file name (without extension) to motif. */
export const MOTIFS = {
  'make-your-unhappy-code-paths-more-expressive': beforeAfter(
    'throw new DomainException(…);',
    'return <b>Result.Failure</b>(…);',
  ),
  'avoid-primitive-obsession-using-strongly-typed-identities': beforeAfter(
    'PlaceBid(Guid, Guid)',
    'PlaceBid(<b>AuctionId</b>, <b>BidId</b>)',
  ),
  'enforce-architecture-with-architecture-tests': drawing(`
    ${box(2, 250, 'Domain', true)}
    ${arrow(256, 640, 'must not depend on')}
    ${box(644, 394, 'Entity Framework')}`),
  'why-i-love-plantuml-diagrams': `<pre>Rel(api, db, "Reads/Writes to")</pre>${drawing(`
    ${box(2, 250, 'API')}
    ${arrow(256, 640, 'Reads/Writes to')}
    ${box(644, 300, 'Database', true)}`)}`,
  'how-measurement-helped-me-decide-whether-to-go-to-university': `
    <p class="verdict"><span>My score: 58% for university.</span><br><b>My answer: no.</b></p>`,
};

const titleOf = (source) => source.match(/^title: '(.+)'$/m)[1].replaceAll("''", "'");
const font = (file) => `data:font/woff2;base64,${readFileSync(new URL(`public/fonts/${file}`, root)).toString('base64')}`;

const page = (title, motif) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><style>
  @font-face { font-family: "IBM Plex Mono"; src: url("${font('ibm-plex-mono-400-normal.woff2')}"); font-weight: 400; }
  @font-face { font-family: "IBM Plex Mono"; src: url("${font('ibm-plex-mono-600-normal.woff2')}"); font-weight: 600; }
  @font-face { font-family: "Inter"; src: url("${font('inter-400-700-normal.woff2')}"); font-weight: 400 700; }
  body {
    width: 1200px; height: 630px; box-sizing: border-box; margin: 0; padding: 64px 80px 56px;
    display: flex; flex-direction: column; justify-content: space-between;
    color: ${INK}; background: ${PAPER}; font-family: Inter, sans-serif;
  }
  h1 { margin: 0; font-size: 72px; line-height: 1.08; letter-spacing: -0.035em; font-weight: 700; text-wrap: balance; }
  h1 span, b { color: ${BLUE}; }
  pre { margin: 0; font: 400 42px/1.6 "IBM Plex Mono", monospace; }
  pre b { font-weight: 600; }
  .before { color: ${MUTED}; text-decoration: line-through; text-decoration-thickness: 3px; }
  .verdict { margin: 0; font-size: 50px; line-height: 1.35; font-weight: 650; letter-spacing: -0.02em; }
  .verdict span { color: ${MUTED}; font-weight: 450; }
  svg { display: block; }
  .label { font: 650 34px Inter; }
  .note { font: 400 28px Inter; fill: ${MUTED}; }
  footer { font-size: 28px; color: ${MUTED}; }
  footer strong { margin-right: 14px; color: ${INK}; font-weight: 650; }
</style></head><body>
  <h1>${title}<span>.</span></h1>
  <div>${motif}</div>
  <footer><strong>Maik Hasler</strong>maik-hasler.de</footer>
</body></html>`;

async function main() {
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
  mkdirSync(new URL('public/og/', root), { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const file of readdirSync(postsDir)) {
    const id = file.replace(/\.mdx?$/, '');
    if (!MOTIFS[id]) throw new Error(`No motif for ${id}: add one to MOTIFS in scripts/post-images.mjs`);
    await tab.setContent(page(titleOf(readFileSync(new URL(file, postsDir), 'utf8')), MOTIFS[id]), { waitUntil: 'load' });
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: fileURLToPath(new URL(`public/og/${id}.png`, root)), type: 'png' });
    console.log(`public/og/${id}.png written`);
  }
  await browser.close();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
