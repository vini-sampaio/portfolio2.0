import { expect, type Page, test } from '@playwright/test';

/** The hrefs of the Other Projects cards, in order. */
const otherProjects = (page: Page) => page.getByRole('list', { name: 'Other Projects' }).getByRole('link').evaluateAll((els) => els.map((e) => e.getAttribute('href')));

test.describe('Work detail template', () => {
  test('hero h1, the sections in Figma order, Other Projects', async ({ page }) => {
    await page.goto('/work/template');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Audi Vehicle Detail Page');
    const kinds = await page.locator('main > *').evaluateAll((els) =>
      els.map((e) => (e.tagName === 'FIGURE' ? 'image' : e.tagName === 'HEADER' ? 'hero' : e.tagName === 'SECTION' && e.querySelector('h2')?.textContent === 'Other Projects' ? 'others' : e.tagName === 'SECTION' ? 'intro' : e.querySelector('hgroup') ? 'blocks' : 'spacer')),
    );
    expect(kinds).toEqual(['spacer', 'hero', 'image', 'intro', 'blocks', 'image', 'blocks', 'image', 'intro', 'blocks', 'others']);
    // the first three case studies
    await expect(otherProjects(page)).resolves.toEqual(['/work/gm-live', '/work/lix-app', '/work/audi']);
  });

  test('the template is not indexed; unknown studies are a 404', async ({ page }) => {
    await page.goto('/work/template');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    const res = await page.goto('/work/does-not-exist');
    expect(res?.status()).toBe(404);
  });

  test('images keep their proportions and are inset by the grid gutter', async ({ page }, info) => {
    await page.goto('/work/template');
    const img = page.locator('main figure img').first();
    await expect(img).toHaveAttribute('alt', /phone/);
    const box = (await img.boundingBox())!;
    const vw = page.viewportSize()!.width;
    const gutter = info.project.name === 'mobile' ? 16 : 32;
    expect(box.x).toBeCloseTo(gutter, 0);
    expect(box.width).toBeCloseTo(vw - 2 * gutter, 0);
    expect(box.width / box.height).toBeCloseTo(2752 / 1536, 1);
  });

  test('homepage project cards: one per case study, in order', async ({ page }) => {
    await page.goto('/');
    const hrefs = await page.locator('#work li a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    expect(hrefs).toEqual(['/work/gm-live', '/work/lix-app', '/work/audi', '/work/chevrolet-latam', '/work/the-bar', '/work/chevy-ev', '/work/cheftime', '/work/oliver-press']);
  });
});

test('the first image is still; the others appear as they scroll in', async ({ page }) => {
  await page.goto('/work/template');
  const figures = page.locator('main figure');
  const opacity = (i: number) => figures.nth(i).evaluate((e) => Number(getComputedStyle(e).opacity));
  expect(await opacity(0)).toBe(1);
  expect(await opacity(1)).toBeLessThan(1);
  await figures.nth(1).scrollIntoViewIfNeeded();
  await expect.poll(() => opacity(1), { timeout: 5000 }).toBe(1);
});

test.describe('Lix App case study', () => {
  test('hero, content from the live page in order, links open in a new tab', async ({ page }) => {
    await page.goto('/work/lix-app');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lix App');
    await expect(page.locator('main header li')).toHaveText(['2026', 'UI/UX / Design Engineer', 'Personal Project']);
    const chapters = await page.locator('main section h2').allTextContents();
    expect(chapters).toEqual([
      'Discovery',
      'Redesign',
      'The Plan',
      'How I used AI',
      'Design system: structure and creation',
      'How I used AI',
      'Project structure: AI as a teammate',
      'Designing in code',
      'How I used AI',
      'The new Lix',
      'Other Projects',
    ]);
    await expect(page.locator('main figure img')).toHaveCount(11);
    await expect(page.locator('main figure iframe')).toHaveAttribute('src', /player\.vimeo\.com\/video\/1249150181/);
    for (const name of ['Try the app, opens in a new tab', 'Components preview page, opens in a new tab']) {
      const link = page.getByRole('link', { name }).first();
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
    await expect(page.getByRole('link', { name: 'Try the app, opens in a new tab' }).first()).toHaveAttribute('href', 'https://lix-roan.vercel.app/');
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  });

  test('the second homepage card opens it', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(800);
    const card = page.locator('#work li').nth(1);
    await card.scrollIntoViewIfNeeded();
    await card.locator('a').first().click();
    await expect(page).toHaveURL(/\/work\/lix-app$/);
    await expect(page.locator('h1:visible')).toHaveText('Lix App');
  });
});

test.describe('GM Live Experience case study', () => {
  test('hero, chapters in order, images, Medium link, the other study', async ({ page }) => {
    await page.goto('/work/gm-live');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('GM Live Experience');
    await expect(page.locator('main header li')).toHaveText(['2025', 'UI/UX / Design System / Prototype', 'General Motors']);
    const chapters = await page.locator('main section h2').allTextContents();
    expect(chapters.slice(0, 5)).toEqual(['The GM Live Experience', 'User Flows', 'Design System', 'Mockups', 'Appendix: Implementing Closed Captions']);
    await expect(page.locator('main figure img')).toHaveCount(11);
    await expect(page.locator('main figure iframe')).toHaveAttribute('src', /player\.vimeo\.com\/video\/1174934539/);
    await expect(page.locator('main h3', { hasText: 'Color and contrast' })).toBeVisible();
    const medium = page.getByRole('link', { name: 'Implementing Closed Captions, opens in a new tab' });
    await expect(medium).toHaveAttribute('href', /medium\.com/);
    await expect(medium).toHaveAttribute('target', '_blank');
    await expect(otherProjects(page)).resolves.toEqual(['/work/lix-app', '/work/audi', '/work/chevrolet-latam']);
  });

  test('the first homepage card opens it', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(800);
    const card = page.locator('#work li').first();
    await card.scrollIntoViewIfNeeded();
    await card.locator('a').first().click();
    await expect(page).toHaveURL(/\/work\/gm-live$/);
    await expect(page.locator('h1:visible')).toHaveText('GM Live Experience');
  });
});

test.describe('Audi Vehicle Detail Page case study', () => {
  test('hero, chapters in order, images, the other studies', async ({ page }) => {
    await page.goto('/work/audi');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Audi Vehicle Detail Page');
    await expect(page.locator('main header li')).toHaveText(['2022', 'UI / Prototype', 'Audi']);
    const chapters = await page.locator('main section h2').allTextContents();
    expect(chapters).toEqual(['Personas', 'Benchmark Analysis', 'Card Sorting', 'Wireframes', 'Design System', 'UI', 'Other Projects']);
    await expect(page.locator('main figure img')).toHaveCount(8);
    await expect(page.locator('main figure iframe')).toHaveAttribute('src', /player\.vimeo\.com\/video\/821259527/);
    await expect(otherProjects(page)).resolves.toEqual(['/work/chevrolet-latam', '/work/the-bar', '/work/chevy-ev']);
  });

  test('the third homepage card opens it', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(800);
    const card = page.locator('#work li').nth(2);
    await card.scrollIntoViewIfNeeded();
    await card.locator('a').first().click();
    await expect(page).toHaveURL(/\/work\/audi$/);
    await expect(page.locator('h1:visible')).toHaveText('Audi Vehicle Detail Page');
  });
});

test.describe('Chevrolet Latin America case study', () => {
  test('hero, chapters in order, images, the other studies', async ({ page }) => {
    await page.goto('/work/chevrolet-latam');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Chevrolet Latin America');
    await expect(page.locator('main header li')).toHaveText(['2022', 'UI/UX', 'Chevrolet']);
    const chapters = await page.locator('main section h2').allTextContents();
    expect(chapters).toEqual(['Style Guide', 'Digital Retail Platform', 'Mockups', 'Other Projects']);
    await expect(page.locator('main figure img')).toHaveCount(6);
    await expect(page.locator('main figure iframe')).toHaveAttribute('src', /player\.vimeo\.com\/video\/730609408/);
    await expect(otherProjects(page)).resolves.toEqual(['/work/the-bar', '/work/chevy-ev', '/work/cheftime']);
  });

  test('the fourth homepage card opens it', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(800);
    const card = page.locator('#work li').nth(3);
    await card.scrollIntoViewIfNeeded();
    await card.locator('a').first().click();
    await expect(page).toHaveURL(/\/work\/chevrolet-latam$/);
    await expect(page.locator('h1:visible')).toHaveText('Chevrolet Latin America');
  });
});

// the studies with images only or few chapters: hero, chapters, images, the next three studies
for (const study of [
  { slug: 'the-bar', title: 'Diageo The Bar', meta: ['2022', 'UI / UX / Prototype', 'Diageo'], chapters: [], images: 3, others: ['chevy-ev', 'cheftime', 'oliver-press'] },
  {
    slug: 'chevy-ev',
    title: 'Chevrolet EV Showroom',
    meta: ['2022', 'UI/UX / Prototype', 'Chevrolet'],
    chapters: ['Information Architecture', 'Content Stacks', 'Wireframes', 'Mockups'],
    images: 5,
    others: ['cheftime', 'oliver-press', 'gm-live'],
  },
  { slug: 'cheftime', title: 'ChefTime', meta: ['2020', 'UI / UX / Prototype', 'Pão de Açúcar'], chapters: [], images: 7, others: ['oliver-press', 'gm-live', 'lix-app'] },
  { slug: 'oliver-press', title: 'Oliver Press', meta: ['2020', 'UI / UX / Prototype', 'Personal Project'], chapters: [], images: 2, others: ['gm-live', 'lix-app', 'audi'] },
]) {
  test(`${study.title} case study: hero, chapters, images, the next three studies`, async ({ page }) => {
    await page.goto(`/work/${study.slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(study.title);
    await expect(page.locator('main header li')).toHaveText(study.meta);
    expect(await page.locator('main section h2').allTextContents()).toEqual([...study.chapters, 'Other Projects']);
    await expect(page.locator('main figure img')).toHaveCount(study.images);
    await expect(otherProjects(page)).resolves.toEqual(study.others.map((slug) => `/work/${slug}`));
  });
}

test('ChefTime: The Problem and The Solution side by side', async ({ page }) => {
  await page.goto('/work/cheftime');
  // the first h3s (the Other Projects cards follow)
  expect((await page.locator('main h3').allTextContents()).slice(0, 2)).toEqual(['The Problem', 'The Solution']);
});

test('the last homepage card opens Oliver Press', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(800);
  const card = page.locator('#work li').last();
  await card.scrollIntoViewIfNeeded();
  await card.locator('a').first().click();
  await expect(page).toHaveURL(/\/work\/oliver-press$/);
  await expect(page.locator('h1:visible')).toHaveText('Oliver Press');
});
