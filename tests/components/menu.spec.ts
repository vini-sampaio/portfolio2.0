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

  test('switching between default and compact never shows the name or the eye outside the pill', async ({ page }) => {
    await page.goto('/about');
    await page.waitForTimeout(1000);
    const watch = () =>
      page.evaluate(() => {
        (window as unknown as { __bad: number }).__bad = 0;
        const bar = document.querySelector('header nav')!;
        const t0 = performance.now();
        const tick = () => {
          const r = bar.getBoundingClientRect();
          for (const k of bar.querySelector('a')!.children) {
            const kr = k.getBoundingClientRect();
            if (+getComputedStyle(k).opacity > 0.02 && (kr.left < r.left - 0.5 || kr.right > r.right + 0.5)) (window as unknown as { __bad: number }).__bad++;
          }
          if (performance.now() - t0 < 800) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    const bad = () => page.evaluate(() => (window as unknown as { __bad: number }).__bad);
    await watch();
    await page.evaluate(() => scrollTo(0, 400));
    await page.waitForTimeout(900);
    await expect(page.locator('header nav')).toHaveAttribute('data-state', 'compact');
    expect(await bad()).toBe(0);
    await watch();
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(900);
    await expect(page.locator('header nav')).toHaveAttribute('data-state', 'default');
    expect(await bad()).toBe(0);
  });

  test('on About the menu is at the top however the page is reached (Next keeps the homepage hidden in the DOM)', async ({ page }, info) => {
    const top = info.project.name === 'mobile' ? 16 : 32;
    const barTop = () => page.locator('header [data-state]').evaluate((el) => Math.round(el.getBoundingClientRect().top));
    await page.goto('/about');
    await expect.poll(barTop).toBe(top);
    await page.goto('/');
    await page.waitForTimeout(800);
    const homeTop = await barTop();
    expect(homeTop).toBeGreaterThan(top);
    await page.locator('header').getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect.poll(barTop, { timeout: 4000 }).toBe(top);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect.poll(barTop, { timeout: 4000 }).toBe(homeTop);
  });
});
