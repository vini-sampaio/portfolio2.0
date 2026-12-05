import type { Suit } from '@/components/CardHomeSkills';
import { fpo } from './fpo';

/** Homepage copy. Sections are added in Phase 3. */
export const home = {
  placeholder: fpo('Homepage in progress.'),
  /** Skill cards (Figma Desktop-home > Hero Image, card-home-skills). Order as in Figma, back to front. */
  skills: [
    { label: 'Visual Design', suit: 'spades' },
    { label: 'UX/UI', suit: 'hearts' },
    { label: 'Design System', suit: 'clubs' },
    { label: 'Design Engineer', suit: 'diamonds' },
  ] satisfies { label: string; suit: Suit }[],
} as const;
