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

  for (const [width, height] of [[1920, 1080], [1512, 860], [1024, 600]] as const) {
    test(`desktop ${width}x${height}: the hero fills the screen, menu and headline vertically centred`, async ({ page }, info) => {
      test.skip(isMobile(info.project.name), 'desktop sizes');
      await page.setViewportSize({ width, height });
      await page.goto('/');
      const r = await page.evaluate(() => {
        const menu = document.querySelector('body > header nav')!.getBoundingClientRect();
        const lines = [...document.querySelectorAll('[data-section="hero"] [data-proximity] > span')].filter((l) => l.getBoundingClientRect().width > 0);
        const first = lines[0].getBoundingClientRect();
        const last = lines[lines.length - 1].getBoundingClientRect();
        return { above: menu.top, below: innerHeight - last.bottom, gap: first.top - menu.bottom, hero: document.querySelector('[data-section="hero"]')!.getBoundingClientRect().height };
      });
      expect(Math.abs(r.above - r.below)).toBeLessThan(1);
      expect(r.gap).toBeCloseTo(16, 0);
      expect(r.hero).toBeCloseTo(height, 0);
    });
  }

  test('mobile: the hero fills the screen, menu and headline vertically centred', async ({ page }, info) => {
    test.skip(!isMobile(info.project.name), 'mobile');
    await page.goto('/');
    const r = await page.evaluate(() => {
      const menu = document.querySelector('body > header nav')!.getBoundingClientRect();
      const lines = [...document.querySelectorAll('[data-section="hero"] [data-proximity] > span')].filter((l) => l.getBoundingClientRect().width > 0);
      const first = lines[0].getBoundingClientRect();
      const last = lines[lines.length - 1].getBoundingClientRect();
      return { above: menu.top, below: innerHeight - last.bottom, gap: first.top - menu.bottom };
    });
    expect(Math.abs(r.above - r.below)).toBeLessThan(1);
    expect(r.gap).toBeCloseTo(32, 0);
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
    // Visual Design: centre 113 right of the section centre, 307.5 from its top (--skills-card-1-*)
    expect(card.x + card.width / 2 - (section.x + section.width / 2)).toBeCloseTo(113, 0);
    expect(card.y + card.height / 2 - section.y).toBeCloseTo(307.5, 0);
    expect((await page.locator('[data-section="skills"]').boundingBox())!.height).toBe(1667);
  });

});

test.describe('Home My work', () => {
  test('a labelled list of project cards under the h2, reached by the Work menu link', async ({ page }) => {
    await page.goto('/');
    const section = page.locator('#work');
    await expect(section.getByRole('heading', { level: 2, name: 'My Work' })).toBeVisible();
    await expect(section.getByRole('list', { name: 'My Work' }).getByRole('listitem')).toHaveCount(8);
    await expect(page.locator('body > header nav a[href="/#work"]')).toHaveCount(1);
  });

  test('desktop: rows alternate wide and narrow cards, as in Figma', async ({ page }, info) => {
    test.skip(isMobile(info.project.name), 'desktop grid');
    await page.goto('/');
    const widths = await page.locator('#work li').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)));
    expect(widths).toEqual([869, 427, 427, 869, 869, 427, 427, 869]);
  });

  test('cards appear one by one once the section is reached', async ({ page }) => {
    await page.goto('/');
    const items = page.locator('#work li');
    expect(Number(await items.first().evaluate((e) => getComputedStyle(e).opacity))).toBeLessThan(1);
    await page.locator('#work ul').scrollIntoViewIfNeeded();
    await expect.poll(() => items.last().evaluate((e) => getComputedStyle(e).opacity), { timeout: 5000 }).toBe('1');
  });
});

test.describe('Home skills cards', () => {
  test('desktop: no two cards overlap', async ({ page }, info) => {
    test.skip(isMobile(info.project.name), 'desktop table');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const list = page.locator('[data-section="skills"] ul');
    await list.scrollIntoViewIfNeeded();
    await expect(list).toHaveAttribute('data-thrown', 'true');
    // each card's corners on the page: the .throw transform applied to the card box, from its anchor
    const quads = await list.locator('li').evaluateAll((items) =>
      items.map((li) => {
        const throwEl = li.firstElementChild as HTMLElement;
        const card = throwEl.firstElementChild as HTMLElement;
        const m = new DOMMatrix(getComputedStyle(throwEl).transform);
        const anchor = li.getBoundingClientRect();
        const w = card.offsetWidth, h = card.offsetHeight;
        return [[0, 0], [w, 0], [w, h], [0, h]].map(([x, y]) => [anchor.left + m.a * x + m.c * y + m.e, anchor.top + m.b * x + m.d * y + m.f]);
      }),
    );
    const axes = (p: number[][]) => p.map((q, i) => { const n = p[(i + 1) % p.length]; return [q[1] - n[1], n[0] - q[0]]; });
    const overlap = (A: number[][], B: number[][]) =>
      [...axes(A), ...axes(B)].every((ax) => {
        const pa = A.map((p) => p[0] * ax[0] + p[1] * ax[1]);
        const pb = B.map((p) => p[0] * ax[0] + p[1] * ax[1]);
        return !(Math.max(...pa) < Math.min(...pb) || Math.max(...pb) < Math.min(...pa));
      });
    for (let i = 0; i < quads.length; i++) for (let j = i + 1; j < quads.length; j++) expect(overlap(quads[i], quads[j]), `cards ${i + 1} and ${j + 1}`).toBe(false);
  });

  test('desktop: a card tilts toward the pointer and settles back', async ({ page }, info) => {
    test.skip(isMobile(info.project.name), 'pointer hover');
    await page.goto('/');
    const list = page.locator('[data-section="skills"] ul');
    await list.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1600);
    const tilt = list.locator('li').nth(2).locator('> div > div'); // Design System: clear of the fixed menu
    const box = (await tilt.boundingBox())!;
    // rotation around Y shows in the matrix as m13 (the perspective alone keeps it a matrix3d at rest)
    const rotationY = () => tilt.evaluate((e) => Math.abs(new DOMMatrix(getComputedStyle(e).transform).m13));
    expect(await rotationY()).toBeLessThan(0.001);
    await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
    await page.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.2, { steps: 5 });
    await expect.poll(rotationY).toBeGreaterThan(0.05);
    await page.mouse.move(5, 5, { steps: 5 });
    await expect.poll(rotationY, { timeout: 4000 }).toBeLessThan(0.005);
  });

  test('the title words have no pointer effect', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-section="skills"] [data-letter]')).toHaveCount(0);
  });
});

test('desktop: a tilted card keeps its size', async ({ page }, info) => {
  test.skip(isMobile(info.project.name), 'pointer hover');
  await page.goto('/');
  const list = page.locator('[data-section="skills"] ul');
  await list.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1600);
  const tilt = list.locator('li').nth(2).locator('> div > div');
  const box = (await tilt.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.2, { steps: 5 });
  await page.waitForTimeout(600);
  // no scale in the transform: the X axis keeps unit length apart from the tilt
  const scale = await tilt.evaluate((e) => { const m = new DOMMatrix(getComputedStyle(e).transform); return Math.hypot(m.m11, m.m12, m.m13); });
  expect(scale).toBeCloseTo(1, 2);
});

test('after the About button, the blue stage holds and My work slides over it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const stage = page.locator('main > div').first();
  await expect(stage).toHaveAttribute('data-measured', '');
  const vh = page.viewportSize()!.height;
  const height = await stage.evaluate((e) => (e as HTMLElement).offsetHeight);
  await page.evaluate((y) => window.scrollTo(0, y), height - vh + 400);
  await expect.poll(async () => Math.round((await stage.boundingBox())!.y + (await stage.boundingBox())!.height)).toBe(vh);
  const workTop = (await page.locator('#work').boundingBox())!.y;
  expect(workTop).toBeCloseTo(vh - 400, 0);
});

test('the Work link lands with the My work title just under the menu', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(800);
  await page.locator('header').getByRole('link', { name: 'Work' }).click();
  const gap = () =>
    page.evaluate(() => {
      const title = document.getElementById('work-title')!.getBoundingClientRect();
      const bar = document.querySelector('header [data-state]')!.getBoundingClientRect();
      return Math.round(title.top - bar.bottom);
    });
  await expect.poll(gap, { timeout: 5000 }).toBe(16);
});

test('mobile: the skill dots are buttons that bring their card into view', async ({ page }, info) => {
  test.skip(!isMobile(info.project.name), 'mobile swipe row');
  await page.goto('/');
  const dots = page.getByRole('group', { name: 'Choose a card' }).getByRole('button');
  await expect(dots).toHaveCount(4);
  await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');
  await dots.nth(2).click();
  await expect(dots.nth(2)).toHaveAttribute('aria-current', 'true');
  const box = await dots.nth(2).boundingBox();
  expect(box!.height).toBeGreaterThanOrEqual(24);
});

test('desktop: the skill dots are hidden (mobile only)', async ({ page }, info) => {
  test.skip(isMobile(info.project.name), 'desktop');
  await page.goto('/');
  await expect(page.locator('[data-section="skills"] [data-dots]')).toBeHidden();
});
