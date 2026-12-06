import { expect, test } from '@playwright/test';

const panel = '[data-page-transition]';
const panelTop = (page: import('@playwright/test').Page) => page.locator(panel).evaluate((el) => Math.round(el.getBoundingClientRect().top));

test.describe('Page transition', () => {
  test('an internal link: the black panel covers the screen, the page changes under it, then it leaves upward', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(800);
    await expect(page.locator(panel)).toBeHidden();
    expect(await page.locator(panel).evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(0, 0, 0)');
    // record every frame: where the panel is and which page is showing
    await page.evaluate((sel) => {
      const w = window as unknown as { __frames: { top: number; path: string }[] };
      w.__frames = [];
      const el = document.querySelector(sel)!;
      const t0 = performance.now();
      const tick = () => {
        w.__frames.push({ top: Math.round(el.getBoundingClientRect().top), path: location.pathname });
        if (performance.now() - t0 < 3000) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, panel);
    await page.locator('header').getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator(panel)).toBeHidden({ timeout: 4000 });
    const frames = await page.evaluate(() => (window as unknown as { __frames: { top: number; path: string }[] }).__frames);
    const firstAbout = frames.findIndex((f) => f.path === '/about');
    // it came up from below and covered the screen before the page changed
    expect(frames.slice(0, firstAbout).some((f) => f.top > 0 && f.top < 1000)).toBe(true);
    expect(frames[firstAbout].top).toBeLessThanOrEqual(0);
    expect(frames[firstAbout].top).toBeGreaterThan(-50);
    // then left through the top
    expect(Math.min(...frames.slice(firstAbout).map((f) => f.top))).toBeLessThan(-500);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('About me');
  });

  test('new-tab and external links do not trigger it', async ({ page }) => {
    await page.goto('/components');
    await page.waitForTimeout(800);
    const link = page.locator('body > footer').getByRole('link', { name: /Linkedin/ });
    await expect(link).toHaveAttribute('target', '_blank');
    await link.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault(), { once: true }));
    await link.click();
    await page.waitForTimeout(300);
    await expect(page.locator(panel)).toBeHidden();
  });

  test('reduced motion: the panel fades instead of moving', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.waitForTimeout(800);
    await page.locator('header').getByRole('link', { name: 'About' }).click();
    await expect.poll(() => page.locator(panel).evaluate((el) => getComputedStyle(el).visibility)).toBe('visible');
    expect(await panelTop(page)).toBe(0);
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator(panel)).toBeHidden({ timeout: 4000 });
  });
});
