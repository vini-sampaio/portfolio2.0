import { expect, test } from '@playwright/test';

const isMobile = (name: string) => name === 'mobile';

test.describe('Home hero', () => {
  test('one h1, read as the sentence; the visual copies and graphics are hidden from assistive tech', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Designer who ships scalable and eye catching experiences');
    const visual = page.locator('[data-section="hero"] [data-proximity]');
    await expect(visual).toHaveCount(2);
    for (const el of await visual.all()) await expect(el).toHaveAttribute('aria-hidden', 'true');
  });

  test('frames the headline as in Figma: menu start, headline below it, section height', async ({ page }, info) => {
    await page.goto('/');
    const hero = (await page.locator('[data-section="hero"]').boundingBox())!;
    const menu = (await page.locator('body > header nav').boundingBox())!;
    const line = (await page.locator('[data-section="hero"] [data-proximity]:visible > span').first().boundingBox())!;
    if (isMobile(info.project.name)) {
      expect([menu.y, line.y, hero.height]).toEqual([96, 176, 552]);
    } else {
      expect([menu.y, line.y, hero.height]).toEqual([224, 288, 968]);
    }
  });

  for (const width of [1024, 1280, 1440, 1920, 2560]) {
    test(`headline lines and menu are centred on the screen at ${width}`, async ({ page }, info) => {
      test.skip(isMobile(info.project.name), 'desktop widths');
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      const offsets = await page.evaluate(() => {
        const mid = document.documentElement.clientWidth / 2;
        const lines = [...document.querySelectorAll('[data-section="hero"] [data-proximity] > span')].filter((l) => l.getBoundingClientRect().width > 0);
        // everything drawn on each line: letters and the badge or eyes in it
        const text = lines.map((l) => {
          const boxes = [...l.querySelectorAll('[data-letter], svg')].map((e) => e.getBoundingClientRect());
          return (Math.min(...boxes.map((b) => b.left)) + Math.max(...boxes.map((b) => b.right))) / 2 - mid;
        });
        const menu = document.querySelector('body > header nav')!.getBoundingClientRect();
        return [...text, menu.left + menu.width / 2 - mid];
      });
      for (const o of offsets) expect(Math.abs(o)).toBeLessThan(1);
    });
  }

  test('mobile: headline lines and menu are centred on the screen', async ({ page }, info) => {
    test.skip(!isMobile(info.project.name), 'mobile');
    await page.goto('/');
    const offsets = await page.evaluate(() => {
      const mid = document.documentElement.clientWidth / 2;
      const lines = [...document.querySelectorAll('[data-section="hero"] [data-proximity] > span')].filter((l) => l.getBoundingClientRect().width > 0);
      const text = lines.map((l) => {
        const letters = l.querySelectorAll('[data-letter]');
        return (letters[0].getBoundingClientRect().left + letters[letters.length - 1].getBoundingClientRect().right) / 2 - mid;
      });
      const menu = document.querySelector('body > header nav')!.getBoundingClientRect();
      return [...text, menu.left + menu.width / 2 - mid];
    });
    for (const o of offsets) expect(Math.abs(o)).toBeLessThan(1);
  });

  test('the badge and the eyes sit between the words', async ({ page }, info) => {
    await page.goto('/');
    const graphics = page.locator('[data-section="hero"] [data-proximity]:visible svg');
    await expect(graphics).toHaveCount(isMobile(info.project.name) ? 2 : 3);
  });

  test('letters near the pointer get heavier and wider, and settle back when it leaves', async ({ page }, info) => {
    test.skip(isMobile(info.project.name), 'pointer hover');
    await page.goto('/');
    const word = page.locator('[data-section="hero"] [data-proximity]:visible [data-letter]').nth(9); // "w" of who
    const box = (await word.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
    await expect.poll(() => word.evaluate((el) => getComputedStyle(el).fontVariationSettings)).toMatch(/"wght" (5|6|7)\d\d/);
    await page.mouse.move(2, 2, { steps: 4 });
    await expect.poll(() => page.locator('[data-section="hero"] [data-letter][style]').count(), { timeout: 4000 }).toBe(0);
  });
});

test('the menu rides up from the hero, sticks and turns compact', async ({ page }, info) => {
  test.skip(isMobile(info.project.name), 'wheel scrolling');
  await page.goto('/');
  const bar = page.locator('body > header nav');
  await expect(bar).toHaveAttribute('data-state', 'default');
  await page.mouse.move(960, 600);
  await page.mouse.wheel(0, 600);
  await expect(bar).toHaveAttribute('data-state', 'compact');
  await expect.poll(async () => Math.round((await bar.boundingBox())!.y)).toBe(32);
});

test.describe('Home skills', () => {
  test('one h2 read as the title, a labelled list of the four skills', async ({ page }) => {
    await page.goto('/');
    const section = page.locator('[data-section="skills"]');
    await expect(section.getByRole('heading', { level: 2 })).toHaveAccessibleName('The cards in my hand');
    await expect(section.getByRole('list', { name: 'Skills' }).getByRole('listitem')).toHaveCount(4);
    await expect(section.getByRole('link', { name: 'More About Me' })).toHaveCount(1);
  });

  test('desktop: the cards are thrown from the stack to their Figma places', async ({ page }, info) => {
    test.skip(isMobile(info.project.name), 'desktop table');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const list = page.locator('[data-section="skills"] ul');
    await expect(list).not.toHaveAttribute('data-thrown');
    await list.scrollIntoViewIfNeeded();
    await expect(list).toHaveAttribute('data-thrown', 'true');
    const section = (await page.locator('[data-section="skills"]').boundingBox())!;
    const card = (await list.locator('li > div').first().boundingBox())!;
    // Visual Design: centre 120.6 right of the section centre, 282.6 from its top
    expect(card.x + card.width / 2 - (section.x + section.width / 2)).toBeCloseTo(120.6, 0);
    expect(card.y + card.height / 2 - section.y).toBeCloseTo(282.6, 0);
    expect((await page.locator('[data-section="skills"]').boundingBox())!.height).toBe(1667);
  });

  test('mobile: a swipe row with dots that follow', async ({ page }, info) => {
    test.skip(!isMobile(info.project.name), 'mobile row');
    await page.goto('/');
    const track = page.locator('[data-section="skills"] ul');
    await track.scrollIntoViewIfNeeded();
    const active = () => page.locator('[data-section="skills"] [data-dots] > span').evaluateAll((els) => els.findIndex((e) => e.hasAttribute('data-active')));
    await expect.poll(active).toBe(0);
    await track.evaluate((ul) => ul.scrollTo({ left: ul.scrollWidth, behavior: 'instant' }));
    await expect.poll(active).toBe(3);
  });
});

test.describe('Home My work', () => {
  test('a labelled list of project cards under the h2, reached by the Work menu link', async ({ page }) => {
    await page.goto('/');
    const section = page.locator('#work');
    await expect(section.getByRole('heading', { level: 2, name: 'My Work' })).toBeVisible();
    await expect(section.getByRole('list', { name: 'My Work' }).getByRole('listitem')).toHaveCount(6);
    await expect(page.locator('body > header nav a[href="/#work"]')).toHaveCount(1);
  });

  test('desktop: rows alternate wide and narrow cards, as in Figma', async ({ page }, info) => {
    test.skip(isMobile(info.project.name), 'desktop grid');
    await page.goto('/');
    const widths = await page.locator('#work li').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)));
    expect(widths).toEqual([869, 427, 427, 869, 869, 427]);
  });

  test('cards appear one by one once the section is reached', async ({ page }) => {
    await page.goto('/');
    const items = page.locator('#work li');
    expect(Number(await items.first().evaluate((e) => getComputedStyle(e).opacity))).toBeLessThan(1);
    await page.locator('#work ul').scrollIntoViewIfNeeded();
    await expect.poll(() => items.last().evaluate((e) => getComputedStyle(e).opacity), { timeout: 5000 }).toBe('1');
  });
});
