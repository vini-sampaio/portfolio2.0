import { expect, test } from '@playwright/test';

test.describe('HomeEye', () => {
  test.skip(({ isMobile }) => isMobile, 'pointer-driven');

  test('pupils aim from their own eye and cross with the pointer between them', async ({ page }) => {
    await page.goto('/components#component-home-eye');
    const eyes = page.locator('#component-home-eye svg[data-eye]');
    await expect(eyes.first()).toHaveAttribute('aria-hidden', 'true');
    const a = (await eyes.nth(0).boundingBox())!;
    const b = (await eyes.nth(1).boundingBox())!;
    const x = (a.x + a.width + b.x) / 2;
    const y = a.y + a.height / 2;
    await page.mouse.move(x - 10, y);
    await page.mouse.move(x, y, { steps: 4 });
    await page.waitForTimeout(500);
    const dx = await eyes.evaluateAll((els) => els.slice(0, 2).map((e) => new DOMMatrix(getComputedStyle(e.querySelector('g g')!).transform).e));
    expect(dx[0]).toBeGreaterThan(1);
    expect(dx[1]).toBeLessThan(-1);
  });

  test('after 1.5s without movement the iris shrinks to 70%', async ({ page }) => {
    await page.goto('/components#component-home-eye');
    await page.mouse.move(100, 100);
    await expect(page.locator('html')).toHaveAttribute('data-eye-idle', '', { timeout: 4000 });
    await expect
      .poll(async () => page.locator('#component-home-eye svg[data-eye] g g path').nth(1).evaluate((e) => getComputedStyle(e).transform), { timeout: 3000 })
      .toBe('matrix(0.7, 0, 0, 0.7, 0, 0)');
  });
});
