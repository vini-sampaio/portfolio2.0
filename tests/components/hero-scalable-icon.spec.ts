import { expect, test } from '@playwright/test';

/** Where a point of the default bracket lands, in page px, against where Figma's hover bracket has it. */
const landing = (svg: import('@playwright/test').Locator) =>
  svg.evaluate((el) => {
    const s = el as SVGSVGElement;
    const bracket = s.querySelectorAll('path')[1] as SVGPathElement;
    const at = (x: number, y: number, m: DOMMatrix) => new DOMPoint(x, y).matrixTransform(m);
    // default arrow 2 start point and the same point in Figma state=hover (126:3175)
    const moved = at(36.3744, 59.0001, bracket.getScreenCTM()!);
    const target = at(63.5006, 88.2487, s.getScreenCTM()!);
    return Math.hypot(moved.x - target.x, moved.y - target.y);
  });

test.describe('HeroScalableIcon', () => {
  test('is decorative', async ({ page }) => {
    await page.goto('/components#component-hero-scalable-icon');
    await expect(page.locator('[data-demo="scalable-default"]')).toHaveAttribute('aria-hidden', 'true');
  });

  test('forced hover lands the brackets on the Figma hover state', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/components#component-hero-scalable-icon');
    expect(await landing(page.locator('[data-demo="scalable-hover"]'))).toBeLessThan(0.5);
  });

  test('hover turns the brackets a quarter, and back', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'pointer hover');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/components#component-hero-scalable-icon');
    const icon = page.locator('[data-demo="scalable-default"]');
    expect(await landing(icon)).toBeGreaterThan(10);
    await icon.hover();
    await expect.poll(() => landing(icon)).toBeLessThan(0.5);
    await page.mouse.move(0, 0);
    await expect.poll(() => landing(icon)).toBeGreaterThan(10);
  });
});
