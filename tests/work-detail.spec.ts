import { expect, test } from '@playwright/test';

test.describe('Work detail template', () => {
  test('hero h1, the sections in Figma order, Other Projects', async ({ page }) => {
    await page.goto('/work/template');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Audi Vehicle Detail Page');
    const kinds = await page.locator('main > *').evaluateAll((els) =>
      els.map((e) => (e.tagName === 'FIGURE' ? 'image' : e.tagName === 'HEADER' ? 'hero' : e.tagName === 'SECTION' && e.querySelector('h2')?.textContent === 'Other Projects' ? 'others' : e.tagName === 'SECTION' ? 'intro' : e.querySelector('hgroup') ? 'blocks' : 'spacer')),
    );
    expect(kinds).toEqual(['spacer', 'hero', 'image', 'intro', 'blocks', 'image', 'blocks', 'image', 'intro', 'blocks', 'others']);
    await expect(page.getByRole('list', { name: 'Other Projects' }).getByRole('link')).toHaveCount(3);
  });

  test('the template is not indexed; unknown studies are a 404', async ({ page }) => {
    await page.goto('/work/template');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    const res = await page.goto('/work/does-not-exist');
    expect(res?.status()).toBe(404);
  });

  test('images keep their proportions and are inset by the grid gutter', async ({ page }, info) => {
    await page.goto('/work/template');
    const img = page.locator('main figure img').first();
    await expect(img).toHaveAttribute('alt', /phone/);
    const box = (await img.boundingBox())!;
    const vw = page.viewportSize()!.width;
    const gutter = info.project.name === 'mobile' ? 16 : 32;
    expect(box.x).toBeCloseTo(gutter, 0);
    expect(box.width).toBeCloseTo(vw - 2 * gutter, 0);
    expect(box.width / box.height).toBeCloseTo(2752 / 1536, 1);
  });

  test('homepage project cards lead to the template', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#work a').first()).toHaveAttribute('href', '/work/template');
  });
});
