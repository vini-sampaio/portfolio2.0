import { styleguide as copy } from '@/content/styleguide';

/** Formatters for token values shown on /components. Labels come from content; units are data. */
const l = copy.labels;
const dot = ' · ';

export const fmt = {
  ms: (ms: number) => `${ms}ms`,
  seconds: (s: number) => `${s}s`,
  px: (n: number) => `${n}px`,
  className: (name: string) => `.${name}`,
  keyValue: (key: string, value: string | number) => `${key}: ${value}`,
  withAlias: (value: string, alias: string | null) => (alias ? `${value}${dot}${alias}` : value),
  modes: (desktop: number, mobile: number) => `${l.desktop} ${desktop}${dot}${l.mobile} ${mobile}`,
  typeSpec: (
    mode: 'desktop' | 'mobile',
    s: { fontSize: number; lineHeight: number; fontWeight: number; fontStyleName: string; letterSpacing: number },
  ) => `${l[mode]} ${s.fontSize}/${s.lineHeight}${dot}${s.fontStyleName} ${s.fontWeight}${dot}${s.letterSpacing}px`,
  springPath: (name: string) => `motion.spring.${name}`,
  spring: (s: { stiffness: number; damping: number; mass: number }) =>
    `stiffness ${s.stiffness}${dot}damping ${s.damping}${dot}mass ${s.mass}`,
};
