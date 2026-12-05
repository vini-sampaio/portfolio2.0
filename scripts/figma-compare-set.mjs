// Compares many variants of one Figma component set against the matching demo elements on /components.
// One Figma image of the whole set at 1x, cropped per variant by its position in the set.
//
// Manifest (tests/figma-refs/<component>.json):
//   { figmaImage, figmaNode, url, pad, tolerance, items: [{ name, node, x, y, w, h, selector }] }
//   tolerance: px of size difference to accept (default 0). Use 1-2 where widths come from text,
//   since browsers and Figma round text metrics differently.
//   x/y/w/h: the variant's position and size inside the component set (from get_metadata)
//   selector: the demo element on the page (e.g. [data-demo="primary-white-default"])
//
// Usage: npm run figma:compare-set -- tests/figma-refs/button.json
// Output: comparisons/<component>-set.png (sheet: name, Figma, build) and .html

import { chromium } from '@playwright/test';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const manifestPath = process.argv[2];
if (!manifestPath) {
  console.error('Usage: npm run figma:compare-set -- tests/figma-refs/<component>.json');
  process.exit(1);
}
const m = JSON.parse(readFileSync(join(root, manifestPath), 'utf8'));
const name = basename(manifestPath, '.json');
const base = process.env.BASE_URL ?? 'http://localhost:3100';
const pad = m.pad ?? 8;
const tolerance = m.tolerance ?? 0;
const outDir = join(root, 'comparisons', name);
mkdirSync(outDir, { recursive: true });
copyFileSync(join(root, m.figmaImage), join(outDir, 'figma.png'));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
await page.goto(base + m.url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

// Lazy images start loading when scrolled into view; wait until they are decoded, not the blur placeholder.
const waitForImages = (el) =>
  el.evaluate((node) =>
    Promise.all(
      [...node.querySelectorAll('img')].map((img) => {
        img.loading = 'eager';
        return img.decode().catch(() => undefined);
      }),
    ),
  );

// Fixed overlays would land on top of the variants: hide Next's dev badge, and the live menu unless it is the subject.
const hide = ['nextjs-portal', ...(m.items.some((i) => i.selector.startsWith('body > header')) ? [] : ['body > header'])];
await page.addStyleTag({ content: hide.map((s) => `${s}{visibility:hidden!important}`).join('') });

const rows = [];
for (const [i, item] of m.items.entries()) {
  const el = page.locator(item.selector).first();
  await el.scrollIntoViewIfNeeded();
  await waitForImages(el);
  const box = await el.boundingBox();
  if (!box) throw new Error(`Not found on page: ${item.selector}`);
  const file = `build-${i}.png`;
  await page.screenshot({
    path: join(outDir, file),
    clip: { x: box.x - pad, y: box.y - pad, width: box.width + pad * 2, height: box.height + pad * 2 },
  });
  const sizeMatch = Math.abs(box.width - item.w) <= tolerance + 0.5 && Math.abs(box.height - item.h) <= tolerance + 0.5;
  rows.push({ ...item, file, buildW: Math.round(box.width), buildH: Math.round(box.height), sizeMatch });
}

const cell = (r) => `background:url(figma.png) ${-(r.x - pad)}px ${-(r.y - pad)}px;width:${r.w + pad * 2}px;height:${r.h + pad * 2}px`;
const html = `<!doctype html><html><head><meta charset="utf-8"><title>${name}</title><style>
body{margin:0;padding:16px;font:13px system-ui;background:#888;color:#111}
table{border-collapse:separate;border-spacing:12px 8px}th{text-align:left;font-weight:600}
td{vertical-align:middle}.name{background:#fff;padding:4px 8px;border-radius:4px;white-space:nowrap}
.bad{background:#ffd5d5}.img{display:block}
</style></head><body><table><tr><th>Variant</th><th>Figma</th><th>Build</th><th>Size (Figma / build)</th></tr>
${rows
  .map(
    (r) => `<tr><td class="name">${r.name}</td><td><div class="img" style="${cell(r)}"></div></td><td><img class="img" src="${r.file}"></td><td class="name ${r.sizeMatch ? '' : 'bad'}">${r.w}x${r.h} / ${r.buildW}x${r.buildH}</td></tr>`,
  )
  .join('\n')}
</table></body></html>`;
writeFileSync(join(outDir, 'index.html'), html);

const view = await browser.newPage({ viewport: { width: 1000, height: 800 } });
await view.goto('file://' + join(outDir, 'index.html'));
await view.screenshot({ path: join(root, 'comparisons', `${name}-set.png`), fullPage: true });
await browser.close();
const mismatched = rows.filter((r) => !r.sizeMatch);
console.log(`figma:compare-set: ${rows.length} variants, ${mismatched.length} size mismatches (tolerance ${tolerance}px). comparisons/${name}-set.png`);
if (mismatched.length) console.log(mismatched.map((r) => `  ${r.name}: Figma ${r.w}x${r.h}, build ${r.buildW}x${r.buildH}`).join('\n'));
