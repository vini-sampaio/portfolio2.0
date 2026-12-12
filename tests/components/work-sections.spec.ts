import { expect, test } from '@playwright/test';

const preview = '/components/preview';
const isMobile = (name: string) => name === 'mobile';

test.describe('WorkHero', () => {
  test('title, summary and a labelled list of details with dots between them', async ({ page }, info) => {
    await page.goto(preview);
    const hero = page.locator('[data-demo="work-hero"]');
    await expect(hero.getByRole('heading', { name: 'Audi Vehicle Detail Page' })).toBeVisible();
    const list = hero.getByRole('list', { name: 'Project details' });
    await expect(list.getByRole('listitem')).toHaveText(['2026', 'Design Engineer', 'UX/UI']);
    const dots = await list.getByRole('listitem').evaluateAll((items) => items.map((li) => getComputedStyle(li, '::after').width));
    const size = isMobile(info.project.name) ? '4px' : '8px';
    expect(dots).toEqual([size, size, 'auto']);
    expect((await hero.boundingBox())?.height).toBe(isMobile(info.project.name) ? 456 : 624);
  });
});

test.describe('WorkIntroSection', () => {
  test('intro (h2) and detail (h3) blocks, detail optional, at most 600 wide', async ({ page }) => {
    await page.goto(preview);
    const both = page.locator('[data-demo="work-intro-section"]');
    await expect(both.getByRole('heading', { level: 2 })).toHaveCount(1);
    await expect(both.getByRole('heading', { level: 3 })).toHaveCount(1);
    const widths = await both.locator('section > div > div').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width));
    for (const w of widths) expect(w).toBeLessThanOrEqual(600);
    const only = page.locator('[data-demo="work-intro-section-intro-only"]');
    await expect(only.getByRole('heading')).toHaveCount(1);
    await expect(only.locator('p')).toHaveCount(0);
  });
});

test.describe('WorkContentBlocks', () => {
  test('desktop: equal columns from the Figma grid, blocks capped at 600', async ({ page }, info) => {
    test.skip(isMobile(info.project.name), 'desktop grid');
    await page.goto(preview);
    const width = async (n: number) => (await page.locator(`[data-demo="work-content-blocks-${n}"] > div > div`).first().boundingBox())?.width;
    expect(await width(4)).toBeCloseTo(286, 0);
    expect(await width(3)).toBeCloseTo(400, 0);
    expect(await width(2)).toBe(600);
    expect(await width(1)).toBe(600);
  });

  test('mobile: stacked, full width', async ({ page }, info) => {
    test.skip(!isMobile(info.project.name), 'mobile stack');
    await page.goto(preview);
    const boxes = await page.locator('[data-demo="work-content-blocks-3"] > div > div').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()));
    expect(boxes.map((b) => Math.round(b.width))).toEqual([342, 342, 342]);
    expect(boxes[1].y).toBeGreaterThan(boxes[0].y + boxes[0].height);
  });

  test('eyebrow and title are grouped, eyebrow optional', async ({ page }) => {
    await page.goto(preview);
    await expect(page.locator('[data-demo="work-content-blocks-1"] hgroup p')).toHaveCount(1);
    await expect(page.locator('[data-demo="work-content-blocks-no-eyebrow"] hgroup p')).toHaveCount(0);
    await expect(page.locator('[data-demo="work-content-blocks-1"]').getByRole('heading', { level: 3 })).toHaveCount(1);
  });
});

test.describe('MyWork', () => {
  test('a list named by the section title, one card link per project', async ({ page }) => {
    await page.goto(preview);
    const section = page.locator('[data-demo="my-work"]');
    const list = section.getByRole('list', { name: 'Other Projects' });
    await expect(list.getByRole('listitem')).toHaveCount(3);
    await expect(list.getByRole('link')).toHaveCount(3);
    // buttons named by their project (shown on mobile only)
    const dots = section.locator('[data-dots][aria-label="Choose a project"] button[aria-label]');
    await expect(dots).toHaveCount(3);
  });

  test('desktop: three equal columns; the hovered narrow card keeps the photo covering its width', async ({ page }, info) => {
    test.skip(isMobile(info.project.name), 'desktop grid');
    await page.goto(preview);
    const items = page.locator('[data-demo="my-work"] li');
    const widths = await items.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)));
    expect(widths).toEqual([427, 427, 427]);
    const cover = await items.first().evaluate((li) => {
      const card = li.firstElementChild!.getBoundingClientRect();
      const photo = li.querySelector('img')!.getBoundingClientRect();
      return { left: photo.left - card.left, right: card.right - photo.right };
    });
    expect(cover.left).toBeLessThanOrEqual(0);
    expect(cover.right).toBeLessThanOrEqual(0);
  });

  test('mobile: swipe row, the dots follow the visible card', async ({ page }, info) => {
    test.skip(!isMobile(info.project.name), 'mobile carousel');
    await page.goto(preview);
    const track = page.locator('[data-demo="my-work"] ul');
    await track.scrollIntoViewIfNeeded();
    const dots = page.locator('[data-demo="my-work"] [data-dots] > button > span');
    const active = () => dots.evaluateAll((els) => els.findIndex((e) => e.hasAttribute('data-active')));
    await expect.poll(active).toBe(0);
    await track.evaluate((ul) => ul.scrollTo({ left: ul.clientWidth * 2, behavior: 'instant' }));
    await expect.poll(active).toBe(2);
    await expect.poll(() => dots.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)))).toEqual([8, 8, 32]);
  });

  test('mobile: the dots are buttons named by their project that bring the card into view', async ({ page }, info) => {
    test.skip(!isMobile(info.project.name), 'mobile carousel');
    await page.goto('/work/gm-live');
    const buttons = page.getByRole('group', { name: 'Choose a project' }).getByRole('button');
    await expect(buttons).toHaveCount(3);
    await buttons.nth(2).scrollIntoViewIfNeeded();
    await buttons.nth(2).click();
    await expect(buttons.nth(2)).toHaveAttribute('aria-current', 'true');
  });
});
