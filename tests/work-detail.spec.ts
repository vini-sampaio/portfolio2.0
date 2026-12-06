import { expect, test } from '@playwright/test';

test.describe('Work detail template', () => {
  test('hero h1, the sections in Figma order, Other Projects', async ({ page }) => {
    await page.goto('/work/template');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Audi Vehicle Detail Page');
    const kinds = await page.locator('main > *').evaluateAll((els) =>
      els.map((e) => (e.tagName === 'FIGURE' ? 'image' : e.tagName === 'HEADER' ? 'hero' : e.tagName === 'SECTION' && e.querySelector('h2')?.textContent === 'Other Projects' ? 'others' : e.tagName === 'SECTION' ? 'intro' : e.querySelector('hgroup') ? 'blocks' : 'spacer')),
    );
    expect(kinds).toEqual(['spacer', 'hero', 'image', 'intro', 'blocks', 'image', 'blocks', 'image', 'intro', 'blocks', 'others']);
    // the real case studies (Lix App so far)
    await expect(page.getByRole('list', { name: 'Other Projects' }).getByRole('link')).toHaveCount(1);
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

  test('homepage project cards: the second leads to Lix App, the others to the template', async ({ page }) => {
    await page.goto('/');
    const links = page.locator('#work li a');
    await expect(links.first()).toHaveAttribute('href', '/work/template');
    await expect(links.nth(1)).toHaveAttribute('href', '/work/lix-app');
  });
});

test('the first image is still; the others appear as they scroll in', async ({ page }) => {
  await page.goto('/work/template');
  const figures = page.locator('main figure');
  const opacity = (i: number) => figures.nth(i).evaluate((e) => Number(getComputedStyle(e).opacity));
  expect(await opacity(0)).toBe(1);
  expect(await opacity(1)).toBeLessThan(1);
  await figures.nth(1).scrollIntoViewIfNeeded();
  await expect.poll(() => opacity(1), { timeout: 5000 }).toBe(1);
});

test.describe('Lix App case study', () => {
  test('hero, content from the live page in order, links open in a new tab', async ({ page }) => {
    await page.goto('/work/lix-app');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lix App');
    await expect(page.locator('main header li')).toHaveText(['2026', 'Design Engineer', 'Personal Project']);
    const chapters = await page.locator('main section h2').allTextContents();
    expect(chapters).toEqual([
      'Discovery',
      'Redesign',
      'The Plan',
      'How I used AI',
      'Design system: structure and creation',
      'How I used AI',
      'Project structure: AI as a teammate',
      'Designing in code',
      'How I used AI',
      'The new Lix',
    ]);
    await expect(page.locator('main figure img')).toHaveCount(12);
    for (const name of ['Try the app, opens in a new tab', 'Components preview page, opens in a new tab']) {
      const link = page.getByRole('link', { name }).first();
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
    await expect(page.getByRole('link', { name: 'Try the app, opens in a new tab' }).first()).toHaveAttribute('href', 'https://lix-roan.vercel.app/');
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  });

  test('the second homepage card opens it', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(800);
    const card = page.locator('#work li').nth(1);
    await card.scrollIntoViewIfNeeded();
    await card.locator('a').first().click();
    await expect(page).toHaveURL(/\/work\/lix-app$/);
    await expect(page.locator('h1:visible')).toHaveText('Lix App');
  });
});
