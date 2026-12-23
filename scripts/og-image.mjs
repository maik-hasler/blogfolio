/**
 * Generates public/og-default.png (1200×630) for Open Graph and Twitter
 * Cards: the greeting next to a small C4 context diagram of Afunto,
 * in the site's paper and ink colours.
 *
 * Run: npm run og   (needs Playwright with Chromium, e.g. `npx playwright install chromium`).
 * A globally installed Playwright copy can be wired in via
 * PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs, a custom Chromium via CHROMIUM_PATH.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? 'playwright');

const root = new URL('../', import.meta.url);
const photo = `data:image/png;base64,${readFileSync(new URL('src/assets/me.png', root)).toString('base64')}`;
/* Embedded as a data: URL, since a page loaded via setContent can't load file: fonts. */
const font = (file) => `data:font/woff2;base64,${readFileSync(new URL(`public/fonts/${file}`, root)).toString('base64')}`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><style>
  @font-face { font-family: "IBM Plex Mono"; src: url("${font('ibm-plex-mono-600-normal.woff2')}"); font-weight: 600; }
  @font-face { font-family: "Inter"; src: url("${font('inter-400-700-normal.woff2')}"); font-weight: 400 700; }
  html, body { margin: 0; }
  body {
    width: 1200px; height: 630px; box-sizing: border-box; padding: 72px 80px;
    display: grid; grid-template-columns: 1fr 420px; align-items: center; gap: 56px;
    color: #1c1b19; font-family: Inter, sans-serif;
    background: #f4f2ed radial-gradient(#dcd6ca 1.4px, transparent 1.6px) 0 0 / 22px 22px;
  }
  .label { font-family: "IBM Plex Mono", monospace; font-size: 20px; color: #6f6a62; }
  .who { display: flex; align-items: center; gap: 20px; margin-top: 26px; }
  .who img { width: 92px; height: 92px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 4px #fffdf9, 0 0 0 6px #bd4060; filter: grayscale(1); }
  h1 { font-size: 92px; line-height: 1; margin: 0; letter-spacing: -0.045em; font-weight: 700; }
  .roles { max-width: 560px; font-size: 30px; line-height: 1.35; margin-top: 30px; color: #6f6a62; }
  .url { font-family: "IBM Plex Mono", monospace; font-size: 20px; color: #2f63d0; margin-top: 34px; }
  .dg { padding: 26px 22px; border: 1.5px solid #dcd7cd; border-radius: 28px; background: #fffdf9; box-shadow: 0 20px 50px rgb(40 30 10 / 0.12); display: grid; justify-items: center; gap: 0; }
  .kick { justify-self: start; font-family: "IBM Plex Mono", monospace; font-size: 15px; color: #2f63d0; margin-bottom: 22px; }
  .row { display: flex; gap: 12px; }
  .p { position: relative; width: 112px; padding: 12px 0 10px; text-align: center; border: 2px solid #1c1b19; border-radius: 12px; font-weight: 650; font-size: 18px; }
  .p::before { content: ''; position: absolute; left: 50%; top: -12px; width: 20px; height: 20px; margin-left: -12px; border: 2px solid #1c1b19; border-radius: 50%; background: #fffdf9; }
  .lines { display: flex; gap: 122px; height: 70px; }
  .lines i { width: 2px; background: #9b958a; position: relative; }
  .lines i::after { content: ''; position: absolute; left: -5px; bottom: -2px; border: 6px solid transparent; border-top: 9px solid #9b958a; border-bottom: 0; }
  .lines i::before { content: ''; position: absolute; left: -3px; top: 26px; width: 8px; height: 8px; border-radius: 50%; background: #bd4060; }
  .sys { width: 280px; padding: 26px 0; margin-top: 4px; border-radius: 16px; background: #2f63d0; color: #fff; text-align: center; font-size: 30px; font-weight: 700; letter-spacing: -0.02em; }
  .sys small { display: block; font: 600 14px "IBM Plex Mono", monospace; opacity: 0.8; margin-top: 4px; letter-spacing: 0; }
</style></head><body>
  <div>
    <div class="label">[Software architect · Oldenburg]</div>
    <div class="who"><img src="${photo}"><h1>Hi, I’m Maik.</h1></div>
    <div class="roles">Software architect, trainer, and IHK examiner. Writing about .NET and architecture.</div>
    <div class="url">maik-hasler.de</div>
  </div>
  <div class="dg">
    <div class="kick">[Afunto · context view]</div>
    <div class="row"><div class="p">Volunteer</div><div class="p">Organizer</div><div class="p">Admin</div></div>
    <div class="lines"><i></i><i></i><i></i></div>
    <div class="sys">Afunto<small>Software system</small></div>
  </div>
</body></html>`;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: fileURLToPath(new URL('public/og-default.png', root)), type: 'png' });
await browser.close();
console.log('public/og-default.png written');
