/**
 * Generates public/og-default.png (1200×630) for Open Graph and Twitter
 * Cards: the hero of the home page, name and role next to the context view
 * of the Afunto diagram, in the site's paper and ink colours.
 *
 * Run: npm run og   (needs Playwright with Chromium, e.g. `npx playwright install chromium`).
 * A globally installed Playwright copy can be wired in via
 * PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs, a custom Chromium via CHROMIUM_PATH.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? 'playwright');

const root = new URL('../', import.meta.url);
/* Embedded as a data: URL, since a page loaded via setContent can't load file: fonts. */
const font = (file) => `data:font/woff2;base64,${readFileSync(new URL(`public/fonts/${file}`, root)).toString('base64')}`;

/** The first level of src/lib/afunto-c4.ts. */
const people = [
  { name: 'Volunteer', does: 'signs up', boxX: 6, arrowX: 87 },
  { name: 'Organizer', does: 'posts', boxX: 126, arrowX: 180 },
  { name: 'Admin', does: 'moderates', boxX: 246, arrowX: 273 },
];

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><style>
  @font-face { font-family: "IBM Plex Mono"; src: url("${font('ibm-plex-mono-400-normal.woff2')}"); font-weight: 400; }
  @font-face { font-family: "Inter"; src: url("${font('inter-400-700-normal.woff2')}"); font-weight: 400 700; }
  html, body { margin: 0; }
  body {
    width: 1200px; height: 630px; box-sizing: border-box; padding: 72px 80px;
    display: grid; grid-template-columns: 1fr 440px; align-items: center; gap: 64px;
    color: #1c1b19; font-family: Inter, sans-serif; background: #f4f2ed;
  }
  h1 { font-size: 100px; line-height: 1.02; margin: 0; letter-spacing: -0.04em; font-weight: 700; }
  h1 span { color: #2f63d0; }
  .roles { font-size: 30px; line-height: 1.4; margin-top: 32px; }
  .url { font-size: 24px; font-weight: 550; color: #2f63d0; margin-top: 36px; }
  .diagram { padding: 28px 24px; border: 1.5px solid #dcd7cd; border-radius: 28px; background: #fffdf9; }
  .diagram svg { display: block; width: 100%; }
  .person { fill: #fffdf9; stroke: #1c1b19; stroke-width: 1.4; }
  .system { fill: #2f63d0; }
  .line { stroke: #6f6a62; stroke-width: 1.2; }
  .title { font: 650 14px Inter; fill: #1c1b19; }
  .system-title { font: 650 22px Inter; fill: #fff; }
  .tag { font: 400 10.5px "IBM Plex Mono"; fill: #6f6a62; }
</style></head><body>
  <div>
    <h1>Maik<br>Hasler<span>.</span></h1>
    <div class="roles">Software architect, trainer, and IHK&nbsp;examiner in Oldenburg</div>
    <div class="url">maik-hasler.de</div>
  </div>
  <div class="diagram">
    <svg viewBox="0 0 360 252">
      <defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 1L9 5L0 9z" fill="#6f6a62"/></marker></defs>
      ${people.map(({ name, does, boxX, arrowX }) => `
        <rect class="person" x="${boxX}" y="4" width="108" height="54" rx="10"/>
        <text class="title" x="${boxX + 54}" y="36" text-anchor="middle">${name}</text>
        <path class="line" d="M${arrowX} 62V145" marker-end="url(#arrow)"/>
        <text class="tag" x="${arrowX + 6}" y="106">${does}</text>`).join('')}
      <rect class="system" x="60" y="152" width="240" height="92" rx="14"/>
      <text class="system-title" x="180" y="206" text-anchor="middle">Afunto</text>
    </svg>
  </div>
</body></html>`;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: fileURLToPath(new URL('public/og-default.png', root)), type: 'png' });
await browser.close();
console.log('public/og-default.png written');
