import { expect, test } from '@playwright/test';

// a real first visit: no test switch
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Loading screen', () => {
  test('first visit: counts to 100%, then the page transition reveals the site', async ({ page }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { __values: number[] };
      w.__values = [];
      const tick = () => {
        const bar = document.querySelector('[data-loading]');
        if (bar) w.__values.push(Number(bar.getAttribute('aria-valuenow')));
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    await page.goto('/');
    const loading = page.getByRole('progressbar', { name: 'Loading the site' });
    await expect(loading).toBeVisible();
    await expect(loading).toContainText('%');
    // the page does not scroll meanwhile
    await page.mouse.wheel(0, 800);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await expect(loading).toHaveCount(0, { timeout: 8000 });
    await expect(page.locator('[data-page-transition]')).toBeHidden({ timeout: 4000 });
    const values = await page.evaluate(() => (window as unknown as { __values: number[] }).__values);
    // it counted up, never down, and reached 100
    expect(values.every((v, i) => i === 0 || v >= values[i - 1])).toBe(true);
    expect(values.at(-1)).toBe(100);
    expect(new Set(values).size).toBeGreaterThan(10);
  });

  test('a reload in the same session skips it', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('progressbar', { name: 'Loading the site' })).toHaveCount(0, { timeout: 8000 });
    await page.reload();
    await expect(page.locator('[data-loading]')).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.hasAttribute('data-loaded'))).toBe(true);
  });
});
