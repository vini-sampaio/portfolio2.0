import { expect, test } from '@playwright/test';

test.describe('About hero', () => {
  test('h1 "About me"; the statement is read once as a sentence', async ({ page }) => {
    await page.goto('/about');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('About me');
    await expect(page.locator('[data-section="about-hero"] .visually-hidden')).toHaveText('10+ years designing. Global brands. 2 cats supervising.');
    // the visual words are hidden from assistive tech
    const visible = await page.locator('[data-section="about-hero"] span[data-line] > span[aria-hidden="true"]').count();
    expect(visible).toBeGreaterThan(5);
  });

  test('every word of the statement reacts to the pointer', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'pointer effect');
    await page.goto('/about');
    const lines = page.locator('[data-section="about-hero"] [data-line]');
    expect(await lines.evaluateAll((ls) => ls.map((l) => l.querySelectorAll('[data-letter]').length > 0))).toEqual([true, true, true, true, true, true]);
    // the brands gallery stays operable: it is not inside an aria-hidden wrapper
    await expect(page.getByRole('group', { name: 'Brands I worked with' })).toBeVisible();
    const years = page.locator('[data-section="about-hero"] [data-proximity]', { hasText: 'years' });
    const box = (await years.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 5 });
    await expect.poll(() => years.evaluate((e) => [...e.querySelectorAll('[data-letter]')].some((l) => getComputedStyle(l).transform !== 'none'))).toBe(true);
  });

  test('the clock shows the current time', async ({ page }) => {
    await page.goto('/about');
    const clock = page.locator('[data-section="about-hero"] svg[data-running]');
    await expect(clock).toHaveCount(1);
    // minute hand angle (drawn at 60 deg) vs the real minutes
    const { angle, expected } = await clock.evaluate((svg) => {
      const hand = svg.querySelectorAll('path')[svg.querySelectorAll('path').length - 2];
      const m = new DOMMatrix(getComputedStyle(hand).transform);
      const rotation = (Math.atan2(m.b, m.a) * 180) / Math.PI;
      const now = new Date();
      return { angle: (((60 + rotation) % 360) + 360) % 360, expected: (now.getMinutes() * 6 + now.getSeconds() / 10) % 360 };
    });
    const diff = Math.min(Math.abs(angle - expected), 360 - Math.abs(angle - expected));
    expect(diff).toBeLessThan(3);
  });

  test('the second hand shows the current seconds and turns on the same pivot as the other hands', async ({ page }) => {
    await page.goto('/about');
    const clock = page.locator('[data-section="about-hero"] svg[data-running]');
    await expect(clock).toHaveCount(1);
    const n = await clock.locator('path').count();
    const { angle, expected, origins } = await clock.evaluate((svg) => {
      const ps = [...svg.querySelectorAll('path')];
      const hand = ps[ps.length - 1];
      const m = new DOMMatrix(getComputedStyle(hand).transform);
      const now = new Date();
      return {
        angle: ((Math.atan2(m.b, m.a) * 180) / Math.PI + 360) % 360,
        expected: ((now.getSeconds() + now.getMilliseconds() / 1000) * 6) % 360,
        origins: ps.slice(-3).map((p) => p.getAttribute('transform-origin')),
      };
    });
    expect(n).toBeGreaterThan(3);
    const diff = Math.min(Math.abs(angle - expected), 360 - Math.abs(angle - expected));
    expect(diff).toBeLessThan(6);
    expect(new Set(origins).size).toBe(1);
  });

  test('brands gallery: the dots are buttons that change the logo', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'the card shows no dots on mobile (Figma)');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/about');
    const gallery = page.getByRole('group', { name: 'Brands I worked with' });
    const dots = gallery.getByRole('button');
    await expect(dots).toHaveCount(8);
    await dots.nth(2).click();
    await expect(dots.nth(2)).toHaveAttribute('aria-current', 'true');
    await expect(gallery.locator('img[data-active]')).toHaveCount(1);
    expect(await gallery.locator('img').nth(2).getAttribute('data-active')).not.toBeNull();
    await expect(gallery.locator('img[data-active]')).toHaveAttribute('alt', 'Honda');
  });

  test('brands gallery: logos slide sideways inside the card', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'dots are desktop only');
    await page.goto('/about');
    const gallery = page.getByRole('group', { name: 'Brands I worked with' });
    await gallery.getByRole('button').nth(1).click();
    const leaving = gallery.locator('img[data-leaving]');
    await expect(leaving).toHaveCount(1);
    // the old logo ends a full window to the left, clipped by the card
    await expect.poll(() => leaving.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41 / el.clientWidth)).toBeCloseTo(-1, 1);
    expect(await gallery.locator('img').first().evaluate((el) => getComputedStyle(el.parentElement!).overflow)).toBe('hidden');
  });

  test('brands gallery: a dot to the left slides the other way', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'dots are desktop only');
    await page.goto('/about');
    const gallery = page.getByRole('group', { name: 'Brands I worked with' });
    await gallery.hover();
    await gallery.getByRole('button').nth(4).click();
    await expect(gallery.getByRole('button').nth(4)).toHaveAttribute('aria-current', 'true');
    await page.waitForTimeout(800);
    await gallery.getByRole('button').nth(1).click();
    const leaving = gallery.locator('img[data-leaving]');
    await expect(leaving).toHaveCount(1);
    // the old logo leaves to the right, a full window away
    await expect.poll(() => leaving.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41 / el.clientWidth)).toBeCloseTo(1, 1);
    await expect(gallery.locator('img[data-active]')).toHaveAttribute('alt', 'AstraZeneca');
  });

  test('brands gallery advances on its own', async ({ page }) => {
    await page.goto('/about');
    const active = () => page.locator('[data-section="about-hero"] [role="group"] img').evaluateAll((els) => els.findIndex((e) => e.hasAttribute('data-active')));
    expect(await active()).toBe(0);
    await page.mouse.move(1, 1);
    await expect.poll(active, { timeout: 8000 }).toBe(1);
  });
});

test.describe('About topics and graph', () => {
  const section = '[data-section="about-topics"]';
  const activeTopic = (page: import('@playwright/test').Page) => page.locator(`${section} li`).evaluateAll((els) => els.findIndex((e) => e.hasAttribute('data-active')));
  const scrollThrough = (page: import('@playwright/test').Page, share: number) =>
    page.evaluate(([sel, share]) => {
      const el = document.querySelector(sel as string) as HTMLElement;
      const top = el.getBoundingClientRect().top + scrollY;
      scrollTo(0, top + (el.offsetHeight - innerHeight) * (share as number));
    }, [section, share] as const);

  test('mobile: scrolling through the pinned card moves through the topics; the current hub grows', async ({ page }, info) => {
    test.skip(info.project.name !== 'mobile', 'pinned card is the mobile layout');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/about');
    await expect(page.locator(`${section} li`)).toHaveCount(4);
    await scrollThrough(page, 0.05);
    await expect.poll(() => activeTopic(page)).toBe(0);
    await scrollThrough(page, 0.95);
    await expect.poll(() => activeTopic(page)).toBe(3);
    await expect(page.locator(`${section} g[data-active]`)).toHaveText('Toolkit');
  });

  test('desktop: blocks scroll beside the sticky graph; the block in the middle of the screen highlights its word', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'desktop layout');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/about');
    const blocks = page.locator(`${section} li`);
    await expect(blocks).toHaveCount(4);
    await expect(blocks.locator('h2')).toHaveText(['Work experience', 'What I do', 'How I work', 'Skills and tools']);
    await expect(page.locator(`${section} button:visible`)).toHaveCount(0);
    const graph = page.locator(`${section} svg`);
    const hubs = ['Experience', 'Design', 'Process', 'Toolkit'];
    const graphTops: number[] = [];
    for (let i = 0; i < 4; i++) {
      await blocks.nth(i).evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await expect.poll(() => activeTopic(page)).toBe(i);
      const active = page.locator(`${section} g[data-active]`);
      await expect(active).toHaveText(hubs[i]);
      // highlighted as in Figma 417:5877: blue dot, larger dark word
      expect(await active.locator('circle').evaluate((c) => getComputedStyle(c).fill)).toBe('rgb(0, 0, 255)');
      expect(await active.locator('text').evaluate((t) => getComputedStyle(t).fill)).toBe('rgb(34, 34, 34)');
      expect(await active.locator('text').evaluate((t) => getComputedStyle(t).fontSize)).toBe('24px');
      graphTops.push(Math.round((await graph.boundingBox())!.y));
    }
    // the graph stays put while the blocks scroll
    expect(graphTops[1]).toBe(0);
  });

  test('desktop: the topics slide up over the hero', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'checked on desktop');
    await page.goto('/about');
    await page.waitForTimeout(500);
    const hero = page.locator('[data-section="about-hero"]');
    const topics = page.locator(section);
    // scroll until the topics cover half the screen: the hero holds still underneath
    const heroBottom = await hero.evaluate((el) => el.getBoundingClientRect().bottom + scrollY);
    await page.evaluate((y) => scrollTo(0, y - innerHeight + 10), heroBottom);
    await page.waitForTimeout(300);
    const before = (await hero.boundingBox())!.y;
    await page.evaluate(() => scrollBy(0, innerHeight / 2));
    await page.waitForTimeout(300);
    expect(Math.round((await hero.boundingBox())!.y)).toBe(Math.round(before));
    expect((await topics.boundingBox())!.y).toBeLessThan(540);
  });

  test('the graph loads only once its area is reached', async ({ page }) => {
    await page.goto('/about');
    await page.waitForTimeout(800);
    await expect(page.locator(`${section} svg`)).toHaveCount(0);
    await page.locator(`${section} [data-graph-area]`).evaluate((el) => el.scrollIntoView({ block: 'center' }));
    // a 1s beat before it starts
    await page.waitForTimeout(600);
    await expect(page.locator(`${section} svg`)).toHaveCount(0);
    await expect(page.locator(`${section} svg[data-ready]`)).toHaveCount(1, { timeout: 12000 });
  });

  test('desktop: changing topic stirs the graph a little', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'desktop layout');
    await page.goto('/about');
    const blocks = page.locator(`${section} li`);
    await blocks.nth(0).evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await expect(page.locator(`${section} svg[data-ready]`)).toHaveCount(1, { timeout: 12000 });
    await page.waitForTimeout(4000);
    const node = page.locator(`${section} g[data-hub]`).last();
    const before = await node.getAttribute('transform');
    await blocks.nth(1).evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await expect.poll(() => node.getAttribute('transform')).not.toBe(before);
  });

  test('graph: hovering a node highlights it and its neighbours; a node can be dragged', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'pointer');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/about');
    await scrollThrough(page, 0.05);
    const hub = page.locator(`${section} g[data-hub]`).first();
    await expect(page.locator(`${section} svg[data-ready]`)).toHaveCount(1, { timeout: 12000 });
    const box = (await hub.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + 4);
    await expect(page.locator(`${section} svg[data-focus]`)).toHaveCount(1);
    expect(await page.locator(`${section} g[data-lit]`).count()).toBeGreaterThan(3);
    const before = await hub.getAttribute('transform');
    await page.mouse.down();
    await page.mouse.move(box.x + 120, box.y + 80, { steps: 6 });
    await page.mouse.up();
    await expect.poll(() => hub.getAttribute('transform')).not.toBe(before);
  });
});

test.describe('About references', () => {
  const section = '[data-section="about-references"]';

  test('desktop: intro, statement heading, the 3 fixed images in the words and 8 spots around it that float', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'desktop layout');
    await page.goto('/about');
    await page.locator(`${section} h2`).first().scrollIntoViewIfNeeded();
    await expect(page.getByRole('heading', { level: 2, name: 'my references are products of my experiences' })).toBeVisible();
    await expect(page.locator(`${section} p:visible`)).toHaveText('On top of my professional path, I still think');
    const inline = page.locator(`${section} h2:visible [data-slot] img`);
    await expect(inline).toHaveCount(3);
    expect(await inline.evaluateAll((imgs) => imgs.map((i) => /references-fixed-0(\d)/.exec(decodeURIComponent((i as HTMLImageElement).src))?.[1]))).toEqual(['1', '2', '3']);
    const spots = page.locator(`${section} [data-float]`);
    await expect(spots).toHaveCount(8);
    await expect.poll(() => page.locator(`${section} [data-float] [data-image]`).count(), { timeout: 6000 }).toBeGreaterThan(4);
    expect(await spots.first().evaluate((el) => getComputedStyle(el).animationName)).toContain('drift');
    expect(await inline.first().locator('xpath=../..').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1920);
  });

  test('desktop: the scattered images rotate at random, each on screen for 8s at most, never twice at once', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'desktop layout');
    test.setTimeout(40000);
    await page.goto('/about');
    await page.locator(`${section} h2`).first().evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const result = await page.evaluate(
      (sel) =>
        new Promise<{ lifetimes: number[]; distinct: number; repeats: number }>((resolve) => {
          const seen = new WeakMap<Element, { a: number; z: number }>();
          const spans: { a: number; z: number; img: string }[] = [];
          let repeats = 0;
          const t0 = performance.now();
          const tick = () => {
            const now = performance.now() - t0;
            const els = [...document.querySelectorAll(`${sel} [data-float] [data-image]`)] as HTMLElement[];
            const imgs = els.map((e) => e.dataset.image!);
            if (new Set(imgs).size !== imgs.length) repeats++;
            for (const e of els) {
              if (!seen.has(e)) {
                const rec = { a: now, z: now, img: e.dataset.image! };
                seen.set(e, rec);
                spans.push(rec);
              }
              seen.get(e)!.z = now;
            }
            if (now < 18000) requestAnimationFrame(tick);
            else resolve({ lifetimes: spans.filter((x) => x.z < 17900).map((x) => x.z - x.a), distinct: new Set(spans.map((x) => x.img)).size, repeats });
          };
          requestAnimationFrame(tick);
        }),
      section,
    );
    expect(result.lifetimes.length).toBeGreaterThan(8);
    expect(Math.max(...result.lifetimes)).toBeLessThanOrEqual(8050);
    expect(result.distinct).toBeGreaterThan(8);
    expect(result.repeats).toBe(0);
  });

  test('mobile: as desktop, intro and white statement on blue, with 4 images; one statement read', async ({ page }, info) => {
    test.skip(info.project.name !== 'mobile', 'mobile layout');
    await page.goto('/about');
    await page.locator(section).scrollIntoViewIfNeeded();
    await expect(page.getByRole('heading', { level: 2, name: 'my references are products of my experiences' })).toHaveCount(1);
    await expect(page.locator(`${section} p:visible`)).toHaveText('On top of my professional path, I still think');
    await expect(page.locator(`${section} h2:visible [data-slot] img`)).toHaveCount(4);
    expect(await page.locator(section).evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(0, 0, 255)');
  });

  test('the held hero never shows behind the references section', async ({ page }) => {
    await page.goto('/about');
    const refs = page.locator(section);
    await refs.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(300);
    const box = (await refs.boundingBox())!;
    // the topmost element at the middle of the section belongs to the section, not the hero
    const owner = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('[data-section]')?.getAttribute('data-section'), [box.x + 20, box.y + box.height / 2]);
    expect(owner).toBe('about-references');
    expect(await refs.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
  });

  test('reduced motion: the images do not float', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'floats are desktop only');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/about');
    expect(await page.locator(`${section} [data-float]`).first().evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  });
});
