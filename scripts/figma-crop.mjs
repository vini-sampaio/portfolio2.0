// Crops a region out of a full-page Figma screenshot, for section references.
// Page sections that share page-level layers (curves crossing sections) are compared against a crop
// of the whole page frame rather than the section frame alone.
//
// Usage: npm run figma:crop -- <full-page.png> <out.png> <x> <y> <width> <height>
//   e.g. npm run figma:crop -- /tmp/home.png tests/figma-refs/home-hero-desktop.png 0 0 1920 968

import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';

const [src, out, x, y, w, h] = process.argv.slice(2);
if (!h) {
  console.error('Usage: npm run figma:crop -- <full-page.png> <out.png> <x> <y> <width> <height>');
  process.exit(1);
}
const browser = await chromium.launch();
const page = await browser.newPage();
const b64 = await page.evaluate(
  async ([data, x, y, w, h]) => {
    const img = await new Promise((resolve) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.src = 'data:image/png;base64,' + data;
    });
    const canvas = new OffscreenCanvas(w, h);
    canvas.getContext('2d').drawImage(img, x, y, w, h, 0, 0, w, h);
    const bytes = new Uint8Array(await (await canvas.convertToBlob({ type: 'image/png' })).arrayBuffer());
    let s = '';
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s);
  },
  [readFileSync(src).toString('base64'), +x, +y, +w, +h],
);
writeFileSync(out, Buffer.from(b64, 'base64'));
await browser.close();
console.log(`figma:crop: ${out} (${w}x${h} from ${x},${y})`);
