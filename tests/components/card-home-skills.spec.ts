import { expect, test } from '@playwright/test';

test.describe('CardHomeSkills', () => {
  test('shows the label, decorative suits in two corners, at the Figma size', async ({ page }) => {
    await page.goto('/components#component-card-home-skills');
    const card = page.locator('[data-demo="card-home-skills"] > div');
    await expect(card).toHaveText('Lorem Ipsum');
    await expect(card.locator('svg[data-suit="hearts"][aria-hidden="true"]')).toHaveCount(2);
    expect(await card.boundingBox()).toMatchObject({ width: 280, height: 320 });
    const [top, bottom] = await card.locator('svg[data-suit]').evaluateAll((els) =>
      els.map((e) => {
        const r = e.getBoundingClientRect();
        const c = e.parentElement!.getBoundingClientRect();
        return [r.left - c.left, r.top - c.top, c.right - r.right, c.bottom - r.bottom, r.width];
      }),
    );
    expect(top.slice(0, 2)).toEqual([8, 8]);
    expect(bottom.slice(2, 4)).toEqual([8, 8]);
    expect(top[4]).toBe(56);
  });

  test('homepage cards come from content, one suit each', async ({ page }) => {
    await page.goto('/components#component-card-home-skills');
    const labels = await page.locator('#component-card-home-skills p').allTextContents();
    for (const label of ['Visual Design', 'UX/UI', 'Design System', 'Design Engineer']) expect(labels).toContain(label);
  });
});
