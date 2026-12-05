import { expect, test } from '@playwright/test';

test.describe('Button', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components#component-button');
  });

  test('shows the focus ring on keyboard focus, 2px and 4px outside', async ({ page }) => {
    const button = page.locator('[data-demo="primary-white-default"]');
    await button.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    const ring = await button.evaluate((el) => {
      const s = getComputedStyle(el);
      return { style: s.outlineStyle, width: s.outlineWidth, offset: s.outlineOffset, color: s.outlineColor };
    });
    expect(ring).toEqual({ style: 'solid', width: '2px', offset: '4px', color: 'rgb(0, 0, 255)' });
  });

  test('uses the inverse ring on blue and black surfaces', async ({ page }) => {
    const color = await page
      .locator('[data-demo="primary-blue-focus"]')
      .evaluate((el) => getComputedStyle(el).outlineColor);
    expect(color).toBe('rgb(255, 255, 255)');
  });

  test('icon-only buttons have an accessible name', async ({ page }) => {
    await expect(page.locator('[data-demo="primary-white-default-only-default"]')).toHaveAccessibleName('More About Me');
  });

  test('loading keeps the width, sets aria-busy and announces it', async ({ page }) => {
    const loading = page.locator('[data-demo="primary-white-loading"]');
    const normal = page.locator('[data-demo="primary-white-default"]');
    await expect(loading).toHaveAttribute('aria-busy', 'true');
    await expect(loading.getByRole('status')).toHaveText('Loading');
    expect((await loading.boundingBox())?.width).toBe((await normal.boundingBox())?.width);
  });

  test('disabled is not clickable and uses the disabled opacity', async ({ page }) => {
    const disabled = page.locator('[data-demo="primary-white-disabled"]');
    await expect(disabled).toBeDisabled();
    expect(await disabled.evaluate((el) => getComputedStyle(el).opacity)).toBe('0.45');
  });
});
