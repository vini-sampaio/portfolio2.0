// Side-by-side and overlay comparison of a Figma screenshot against the running build.
//
// 1. Save the Figma render at 1x into tests/figma-refs/ (get_screenshot with maxDimension = the frame width),
//    named <page>-<section>-<device>.png, e.g. home-hero-desktop.png
// 2. With the dev server running (npm run dev -- -p 3100):
//    npm run figma:compare -- --figma tests/figma-refs/home-hero-desktop.png --url / --selector "[data-section=hero]"
//
// Options: --figma <png> (required)  --url <path> (default /)  --selector <css> (default: full page)
//          --width <px> (default: width of the Figma image)  --base <url> (default http://localhost:3100)
//          --keep-menu yes (keep the live menu, hidden by default; use when the Figma frame includes it)
//          --wait <ms> (default 1200: time for reveals to finish after scrolling to the element)
// Output in comparisons/ (gitignored): <name>-build.png, <name>.html (interactive overlay slider) and <name>.png (side by side).

import { chromium } from '@playwright/test';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith('--') ? [...acc, [a.slice(2), all[i + 1]]] : acc), []),
);
if (!args.figma) {
  console.error('Usage: npm run figma:compare -- --figma tests/figma-refs/<name>.png [--url /] [--selector css] [--width 1920]');
  process.exit(1);
}

const figmaPath = join(root, args.figma);
const png = readFileSync(figmaPath);
const figmaWidth = png.readUInt32BE(16);
const figmaHeight = png.readUInt32BE(20);
const width = Number(args.width ?? figmaWidth);
const base = args.base ?? 'http://localhost:3100';
const name = basename(args.figma, '.png');
const outDir = join(root, 'comparisons');
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: Math.max(figmaHeight, 800) }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
await page.goto(base + (args.url ?? '/'), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const buildPath = join(outDir, `${name}-build.png`);
// Fixed overlays would land on top of long elements: hide Next's dev badge, and the live menu unless it is the subject.
const keepMenu = args['keep-menu'] === 'yes' || args.selector?.startsWith('body > header');
const hide = ['nextjs-portal', ...(keepMenu ? [] : ['body > header'])];
await page.addStyleTag({ content: hide.map((s) => `${s}{visibility:hidden!important}`).join('') });
// Lazy images start loading when scrolled into view; load them all and wait until decoded (not the blur placeholder).
await page.evaluate(() =>
  Promise.all(
    [...document.images].map((img) => {
      img.loading = 'eager';
      return img.decode().catch(() => undefined);
    }),
  ),
);
// Scroll through the element like a visitor, so scroll-triggered reveals run, then let them finish.
if (args.selector) {
  await page.locator(args.selector).first().evaluate(async (el) => {
    const top = el.getBoundingClientRect().top + window.scrollY;
    for (let y = top - window.innerHeight; y < top + el.offsetHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, Math.max(0, y));
      await new Promise((r) => setTimeout(r, 150));
    }
  });
  await page.waitForTimeout(Number(args.wait ?? 1200));
}
if (args.selector) await page.locator(args.selector).first().screenshot({ path: buildPath });
else await page.screenshot({ path: buildPath, fullPage: true });
copyFileSync(figmaPath, join(outDir, `${name}-figma.png`));

const html = `<!doctype html><html><head><meta charset="utf-8"><title>${name}</title><style>
body{margin:0;font:14px system-ui;background:#f4f4f4;color:#111}
header{padding:12px 16px;display:flex;gap:16px;align-items:center;position:sticky;top:0;background:#fff;z-index:2}
.side{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px}
.side figure{margin:0}.side img{width:100%;display:block;background:#fff}
.overlay{position:relative;margin:16px;width:${width}px}
.overlay img{display:block;width:${width}px}.overlay .top{position:absolute;inset:0;opacity:.5}
</style></head><body>
<header><strong>${name}</strong><label>Overlay opacity <input id="o" type="range" min="0" max="100" value="50"></label><span>Figma: ${figmaWidth}x${figmaHeight}</span></header>
<div class="side"><figure><figcaption>Figma</figcaption><img src="${name}-figma.png"></figure><figure><figcaption>Build</figcaption><img src="${name}-build.png"></figure></div>
<div class="overlay"><img src="${name}-figma.png"><img class="top" id="top" src="${name}-build.png"></div>
<script>o.oninput=()=>top.style.opacity=o.value/100</script>
</body></html>`;
const htmlPath = join(outDir, `${name}.html`);
writeFileSync(htmlPath, html);

const view = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await view.goto('file://' + htmlPath);
await view.locator('.side').screenshot({ path: join(outDir, `${name}.png`) });
await browser.close();
console.log(`figma:compare: comparisons/${name}.png (side by side), comparisons/${name}.html (overlay slider)`);
