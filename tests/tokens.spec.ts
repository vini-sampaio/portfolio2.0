import { expect, test } from '@playwright/test';
import figma from '../tokens/figma-variables.json' with { type: 'json' };

/**
 * The generated CSS must resolve to the Figma values: Desktop mode at 1920 (where fluid type
 * reaches its Desktop value) and Mobile mode at 390.
 */
type Vars = Record<string, (string | number)[]>;
const collections = figma.collections as unknown as { name: string; modes: string[]; vars: Vars }[];
const all: Record<string, { modes: string[]; values: (string | number)[] }> = {};
for (const c of collections) for (const [k, [, ...v]] of Object.entries(c.vars)) all[k] = { modes: c.modes, values: v };

function resolve(name: string, mode: string): string | number {
  const v = all[name];
  const i = Math.max(0, v.modes.indexOf(mode));
  const raw = v.values[i];
  return typeof raw === 'string' && raw.startsWith('{') ? resolve(raw.slice(1, -1), mode) : raw;
}

// [Figma variable, CSS variable, CSS property used to measure it]
const checks: [string, string, string][] = [
  ['display-xl/font-size', '--display-xl-font-size', 'font-size'],
  ['display-xl/letter-spacing', '--display-xl-letter-spacing', 'letter-spacing'],
  ['h2/line-height', '--h2-line-height', 'line-height'],
  ['body-s/font-size', '--body-s-font-size', 'font-size'],
  ['gap/xxl', '--gap-xxl', 'width'],
  ['layout/grid-gutter', '--layout-grid-gutter', 'width'],
  ['layout/grid-margin', '--layout-grid-margin', 'width'],
  ['radius/xl', '--radius-xl', 'width'],
];

async function measure(page: import('@playwright/test').Page, cssVar: string, prop: string) {
  return page.evaluate(
    ([v, p]) => {
      const probe = document.createElement('div');
      probe.style.position = 'absolute';
      probe.style.setProperty(p, `var(${v})`);
      document.body.append(probe);
      const value = getComputedStyle(probe).getPropertyValue(p);
      probe.remove();
      return value;
    },
    [cssVar, prop] as const,
  );
}

test('tokens resolve to the Figma values for this mode', async ({ page }, info) => {
  const mode = info.project.name === 'mobile' ? 'Mobile' : 'Desktop';
  await page.goto('/components');
  for (const [figmaName, cssVar, prop] of checks) {
    const value = parseFloat(await measure(page, cssVar, prop));
    expect(value, `${cssVar} (${mode})`).toBeCloseTo(Number(resolve(figmaName, mode)), 0);
  }
  expect(await measure(page, '--titles-titles-secondary', 'color')).toBe('rgb(0, 0, 255)');
  expect(await measure(page, '--display-xl-font-weight', 'font-weight')).toBe('300');
  expect(await measure(page, '--h4-font-weight', 'font-weight')).toBe('500');
});
