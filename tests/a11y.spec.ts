import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['/', '/about', '/work/template', '/work/lix-app', '/work/gm-live', '/work/audi', '/work/chevrolet-latam', '/work/the-bar', '/work/chevy-ev', '/work/cheftime', '/work/oliver-press', '/components', '/components/preview', '/this-page-does-not-exist'];

for (const path of pages) {
  test(`no WCAG A/AA violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    // [data-contrast-exception] marks the contrast exceptions accepted in docs/DECISIONS.md; everything else is checked.
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .exclude('[data-contrast-exception]')
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} (${v.help})`)).toEqual([]);
  });
}

for (const path of ['/', '/about', '/work/template', '/work/lix-app', '/work/gm-live', '/work/audi', '/work/chevrolet-latam', '/work/the-bar', '/work/chevy-ev', '/work/cheftime', '/work/oliver-press', '/components', '/components/preview', '/this-page-does-not-exist']) {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    test(`no console errors or hydration mismatches on ${path} (${reducedMotion})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      // a looping Vimeo video never lets the network go idle: stub the player
      await page.route('https://player.vimeo.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '' }));
      const errors: string[] = [];
      // the 404 page's own document is meant to answer 404; the browser logs that as an error
      const expected = (text: string) => path === '/this-page-does-not-exist' && text.includes('status of 404');
      page.on('console', (m) => m.type() === 'error' && !expected(m.text()) && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(path, { waitUntil: 'networkidle' });
      await page.waitForTimeout(500);
      expect(errors).toEqual([]);
    });
  }
}
