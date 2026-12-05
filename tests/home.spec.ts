import { expect, test } from '@playwright/test';

const isMobile = (name: string) => name === 'mobile';

test.describe('Home hero', () => {
  test('one h1, read as the sentence; the visual copies and graphics are hidden from assistive tech', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Designer who ships scalable and eye catching experiences');
    const visual = page.locator('[data-section="hero"] [data-proximity]');
    await expect(visual).toHaveCount(2);
    for (const el of await visual.all()) await expect(el).toHaveAttribute('aria-hidden', 'true');
  });

  test('frames the headline as in Figma: menu start, headline below it, section height', async ({ page }, info) => {
    await page.goto('/');
    const hero = (await page.locator('[data-section="hero"]').boundingBox())!;
    const menu = (await page.locator('body > header nav').boundingBox())!;
    const line = (await page.locator('[data-section="hero"] [data-proximity]:visible > span').first().boundingBox())!;
    if (isMobile(info.project.name)) {
      expect([menu.y, line.y, hero.height]).toEqual([96, 176, 552]);
    } else {
      expect([menu.y, line.y, hero.height]).toEqual([224, 288, 968]);
    }
  });

  test('the badge and the eyes sit between the words', async ({ page }, info) => {
    await page.goto('/');
    const graphics = page.locator('[data-section="hero"] [data-proximity]:visible svg');
    await expect(graphics).toHaveCount(isMobile(info.project.name) ? 2 : 3);
  });

  test('letters near the pointer get heavier and wider, and settle back when it leaves', async ({ page }, info) => {
    test.skip(isMobile(info.project.name), 'pointer hover');
    await page.goto('/');
    const word = page.locator('[data-section="hero"] [data-proximity]:visible [data-letter]').nth(9); // "w" of who
    const box = (await word.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
    await expect.poll(() => word.evaluate((el) => getComputedStyle(el).fontVariationSettings)).toMatch(/"wght" (5|6|7)\d\d/);
    await page.mouse.move(2, 2, { steps: 4 });
    await expect.poll(() => page.locator('[data-section="hero"] [data-letter][style]').count(), { timeout: 4000 }).toBe(0);
  });
});

test('the menu rides up from the hero, sticks and turns compact', async ({ page }, info) => {
  test.skip(isMobile(info.project.name), 'wheel scrolling');
  await page.goto('/');
  const bar = page.locator('body > header nav');
  await expect(bar).toHaveAttribute('data-state', 'default');
  await page.mouse.move(960, 600);
  await page.mouse.wheel(0, 600);
  await expect(bar).toHaveAttribute('data-state', 'compact');
  await expect.poll(async () => Math.round((await bar.boundingBox())!.y)).toBe(32);
});
