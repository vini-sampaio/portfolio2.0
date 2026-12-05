import type { Suit } from '@/components/CardHomeSkills';

/** A headline line: text, or a slot where the hero places a graphic (the text around keeps its spaces as in Figma). */
export type HeroLinePart = string | { slot: 'badge' | 'eye' | 'eye-lead' };

/** Homepage copy, section by section (Phase 3). */
export const home = {
  hero: {
    /** The h1 as read by screen readers (the visual lines below are decorative copies). */
    headline: 'Designer who ships scalable and eye catching experiences',
    /**
     * Visual lines, as broken in Figma. Trailing spaces are Figma's and kept: they shift those lines
     * by half a space. Slots: badge between scalable and and; eye between eye and catching;
     * eye-lead hangs left of eye (desktop only).
     */
    lines: {
      desktop: [['Designer who ships '], ['scalable', { slot: 'badge' }, 'and '], [{ slot: 'eye-lead' }, 'eye', { slot: 'eye' }, 'catching'], ['experiences']],
      mobile: [['Designer'], ['who ships'], ['scalable', { slot: 'badge' }, 'and '], ['eye', { slot: 'eye' }, 'catching'], ['experiences']],
    } satisfies Record<'desktop' | 'mobile', HeroLinePart[][]>,
  },
  /** Skill cards (Figma Desktop-home > Hero Image, card-home-skills). Order as in Figma, back to front. */
  skills: [
    { label: 'Visual Design', suit: 'spades' },
    { label: 'UX/UI', suit: 'hearts' },
    { label: 'Design System', suit: 'clubs' },
    { label: 'Design Engineer', suit: 'diamonds' },
  ] satisfies { label: string; suit: Suit }[],
} as const;
