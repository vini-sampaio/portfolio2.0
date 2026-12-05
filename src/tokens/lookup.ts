import { colorTokens, dimensionTokens } from './tokens';

/**
 * Token values for JS, by Figma name. Use only where CSS can't take a var(), e.g. values Motion
 * must parse to scale-correct during layout animations. Desktop value unless mode is given.
 */
export function px(name: string, mode: 'desktop' | 'mobile' = 'desktop'): number {
  const t = dimensionTokens.find((d) => d.name === name);
  if (!t) throw new Error(`Unknown dimension token ${name}`);
  return mode === 'mobile' && 'mobile' in t ? t.mobile : t.desktop;
}

export function color(name: string): string {
  const t = colorTokens.find((c) => c.name === name);
  if (!t) throw new Error(`Unknown color token ${name}`);
  return t.value;
}
