import { expect, test } from '@playwright/test';

test('404: status 404, no menu, the heading reads "404, page not found", the eye is the 0, a button home', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist');
  expect(response!.status()).toBe(404);
  await expect(page).toHaveTitle(/Page not found/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('404, page not found');
  await expect(page.locator('main h1 [data-eye]')).toBeVisible();
  await expect(page.locator('body > header')).toBeHidden();
  await expect(page.getByText('This page doesn’t exist, or it moved.')).toBeVisible();
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('body > header')).toBeVisible();
});
