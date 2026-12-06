import { expect, test } from '@playwright/test';

test.describe('Footer', () => {
  test('the email is plain text; LinkedIn and Instagram open in a new tab with the outward arrow', async ({ page }) => {
    await page.goto('/components');
    const footer = page.locator('body > footer');
    await expect(footer.getByText('hi.vinisampaio@gmail.com')).toBeVisible();
    await expect(footer.locator('a[href^="mailto:"]')).toHaveCount(0);
    const links = footer.getByRole('list', { name: 'Elsewhere' }).getByRole('link');
    await expect(links).toHaveCount(2);
    // Resume is hidden for now
    await expect(footer.getByRole('link', { name: /Resume/ })).toHaveCount(0);
    for (const [name, href] of [
      ['Linkedin, opens in a new tab', 'https://www.linkedin.com/in/vinicius-sampaio/'],
      ['Instagram, opens in a new tab', 'https://www.instagram.com/viniplayground'],
    ]) {
      const link = footer.getByRole('link', { name });
      await expect(link).toHaveAttribute('href', href);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link.locator('svg')).toHaveCount(1);
    }
  });

  test('Copy email shows the copy icon', async ({ page }) => {
    await page.goto('/components');
    const button = page.locator('body > footer').getByRole('button', { name: 'Copy email' });
    const copySvg = await button.locator('svg').innerHTML();
    const outward = await page.locator('body > footer').getByRole('link', { name: /Linkedin/ }).locator('svg').innerHTML();
    expect(copySvg).not.toBe(outward);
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
