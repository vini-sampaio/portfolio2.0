import { expect, test } from '@playwright/test';

const lift = (card: import('@playwright/test').Locator) =>
  card.evaluate((a) => {
    const media = a.querySelector('[class*="media"]:not([class*="mediaClip"]):not([class*="mediaInner"])')!;
    const content = a.querySelector('[class*="content"]') as HTMLElement;
    return {
      lift: new DOMMatrix(getComputedStyle(media).transform).f,
      contentHeight: content.offsetHeight,
      opacity: getComputedStyle(content).opacity,
    };
  });

test.describe('CardWork', () => {
  test('one link covers the card, named by its button label (See + title), described by the description, no other controls', async ({ page }) => {
    await page.goto('/components#component-card-work');
    const card = page.locator('[data-demo="card-work-hover"]');
    const link = card.getByRole('link');
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAccessibleName('See Lorem ipsum dolor');
    await expect(link).toHaveAccessibleDescription(/^Lorem ipsum dolor sit amet/);
    await expect(card.getByRole('button')).toHaveCount(0);
    await expect(card.getByRole('heading', { name: 'Lorem ipsum dolor' })).toBeVisible();
    await expect(card.locator('[data-presentational]').first()).toHaveAttribute('aria-hidden', 'true');
    expect(await link.boundingBox()).toEqual(await card.boundingBox());
  });

  test('desktop: the image covers the card, then lifts by the content height on hover and keyboard focus', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'hover layout is desktop only');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/components#component-card-work');
    const card = page.locator('[data-demo="card-work-default"]');
    await card.scrollIntoViewIfNeeded();
    await expect.poll(() => lift(card)).toMatchObject({ lift: 0, opacity: '0' });

    await card.hover();
    await expect.poll(async () => { const s = await lift(card); return s.opacity === '1' && s.lift === -s.contentHeight && s.contentHeight > 0; }).toBe(true);

    await page.mouse.move(0, 0);
    await expect.poll(() => lift(card)).toMatchObject({ lift: 0, opacity: '0' });
    await page.keyboard.press('Tab');
    await card.getByRole('link').focus();
    await expect.poll(async () => (await lift(card)).opacity).toBe('1');
  });

  test('desktop: matches the Figma size, 480px tall', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'desktop size');
    await page.goto('/components#component-card-work');
    const box = await page.locator('[data-demo="card-work-hover"]').boundingBox();
    expect(box?.height).toBe(480);
  });

  test('mobile: always open, image on top, full-width button', async ({ page }, info) => {
    test.skip(info.project.name !== 'mobile', 'mobile layout');
    await page.goto('/components#component-card-work');
    const card = page.locator('[data-demo="card-work-default"]');
    await card.scrollIntoViewIfNeeded();
    const s = await lift(card);
    expect(s).toMatchObject({ lift: 0, opacity: '1' });
    const [icon, full] = await card.locator('[data-presentational]').evaluateAll((els) => els.map((e) => getComputedStyle(e).display));
    expect(icon).toBe('none');
    expect(full).toBe('flex');
    expect((await card.locator('[data-presentational]').nth(1).boundingBox())?.width).toBe((await card.boundingBox())?.width);
    // the image window (the photo inside is larger, at its cover size, and clipped)
    const cardBox = (await card.boundingBox())!;
    const imageBox = (await card.locator('[class*="mediaClip"]').boundingBox())!;
    expect(imageBox.y).toBeCloseTo(cardBox.y, 0);
    expect(imageBox.height).toBe(200);
    expect(imageBox.width).toBe(cardBox.width);
  });
});
