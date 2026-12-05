import { expect, test } from '@playwright/test';

test.describe('Menu', () => {
  test('is default at the top, compact once scrolled, default again at the top', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'wheel scrolling is desktop only; mobile layout is checked below');
    await page.goto('/components');
    const bar = page.locator('body > header nav');
    await expect(bar).toHaveAttribute('data-state', 'default');
    await page.mouse.move(960, 600);
    await page.mouse.wheel(0, 800);
    await expect(bar).toHaveAttribute('data-state', 'compact');
    await page.mouse.wheel(0, -3000);
    await expect(bar).toHaveAttribute('data-state', 'default');
  });

  test('home link is named Vini Sampaio in both states', async ({ page }) => {
    await page.goto('/components');
    await expect(page.locator('[data-demo="menu-default"] nav a').first()).toHaveAccessibleName('Vini Sampaio');
    await expect(page.locator('[data-demo="menu-compact"] nav a').first()).toHaveAccessibleName('Vini Sampaio');
  });

  test('sits where Figma puts it', async ({ page }, info) => {
    await page.goto('/components');
    const box = await page.locator('body > header nav').boundingBox();
    if (info.project.name === 'mobile') expect(box).toMatchObject({ x: 24, y: 16, width: 342, height: 48 });
    else expect(box).toMatchObject({ y: 32, width: 480, height: 48 });
  });

  test('menu buttons show a white focus ring 1px outside', async ({ page }) => {
    await page.goto('/components');
    const link = page.locator('body > header nav li a').first();
    await link.focus();
    const ring = await link.evaluate((el) => {
      const s = getComputedStyle(el);
      return [s.outlineWidth, s.outlineOffset, s.outlineColor];
    });
    expect(ring).toEqual(['2px', '1px', 'rgb(255, 255, 255)']);
  });
});
