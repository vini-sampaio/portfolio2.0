import { assets } from '@assets/index';
import { fpo } from './fpo';

/** A statement line: words, and slots where the hero places a graphic. tone dark: Titles/titles-primary (Figma). */
export type AboutLinePart = string | { slot: 'clock' | 'globe' | 'brands' | 'cats' };
export type AboutLine = { parts: AboutLinePart[]; tone?: 'dark' };

/** About page copy (Figma Desktop-about 148:6090, Mobile-about 165:995). */
export const about = {
  meta: { title: 'About me', description: fpo('Ten years designing for global brands, with two cats supervising.') },
  hero: {
    title: 'About me',
    /** The statement as read by screen readers (the visual lines are decorative copies). */
    statement: '10 years designing. Global brands. 2 cats supervising.',
    lines: [
      { parts: ['10', { slot: 'clock' }, 'years'] },
      { parts: ['designing'] },
      { parts: ['Global', { slot: 'globe' }], tone: 'dark' },
      { parts: [{ slot: 'brands' }, 'Brands'], tone: 'dark' },
      { parts: ['2 cats', { slot: 'cats' }] },
      { parts: ['supervising'] },
    ] satisfies AboutLine[],
    brands: {
      label: 'Brands I worked with',
      /** Accessible name of each dot; {n} and {total} are filled in. */
      dotLabel: 'Show brand {n} of {total}',
      /** Placeholder: one logo from Figma, repeated for the eight dots until the real logos arrive. */
      items: Array.from({ length: 8 }, () => ({ name: fpo('Cadillac'), logo: assets.about.heroBrand01 })),
    },
  },
} as const;
