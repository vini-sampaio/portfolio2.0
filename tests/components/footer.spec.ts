import { expect, test } from '@playwright/test';

test.describe('Footer', () => {
  test('email is a mailto link and the links are links', async ({ page }) => {
    await page.goto('/components');
    const footer = page.locator('body > footer');
    await expect(footer.getByRole('link', { name: 'hi.vinisampaio@gmail.com' })).toHaveAttribute('href', 'mailto:hi.vinisampaio@gmail.com');
    await expect(footer.getByRole('list', { name: 'Elsewhere' }).getByRole('link')).toHaveCount(3);
  });

  test('Copy email copies, confirms and announces', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium only');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/components');
    const footer = page.locator('body > footer');
    await footer.getByRole('button', { name: 'Copy email' }).click();
    await expect(footer.getByRole('button', { name: 'Copied' })).toBeVisible();
    await expect(footer.getByRole('status')).toHaveText('Copied');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('hi.vinisampaio@gmail.com');
  });
});
