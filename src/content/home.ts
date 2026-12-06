import type { Suit } from '@/components/CardHomeSkills';
import type { StaticImageData } from 'next/image';
import { fpo } from './fpo';
import { lixApp } from './work/lix-app';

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
  /** My work (Figma Desktop-home 74:1248, Mobile-home 133:267). Projects are placeholders until the case studies exist (Phase 4). */
  work: {
    id: 'work',
    title: 'My Work',
    projects: [
      { title: fpo('Lorem ipsum dolor'), description: fpo('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras libero orci, facilisis non tristique ut, tincidunt eu nisl.'), href: fpo('/work/template') },
      // the second card is the first real case study
      { title: lixApp.title, description: lixApp.card.description, href: `/work/${lixApp.slug}`, image: lixApp.card.image as StaticImageData | undefined },
      { title: fpo('Consectetur adipiscing'), description: fpo('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras libero orci, facilisis non tristique ut, tincidunt eu nisl.'), href: fpo('/work/template') },
      { title: fpo('Cras libero orci'), description: fpo('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras libero orci, facilisis non tristique ut, tincidunt eu nisl.'), href: fpo('/work/template') },
      { title: fpo('Facilisis non tristique'), description: fpo('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras libero orci, facilisis non tristique ut, tincidunt eu nisl.'), href: fpo('/work/template') },
      { title: fpo('Tincidunt eu nisl'), description: fpo('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras libero orci, facilisis non tristique ut, tincidunt eu nisl.'), href: fpo('/work/template') },
    ],
  },
  /** Skill cards (Figma Desktop-home > Hero Image, card-home-skills). Order as in Figma, back to front. art: the image-slot artwork when it isn't the default. */
  skills: [
    { label: 'Visual Design', suit: 'spades' },
    { label: 'UX/UI', suit: 'hearts', art: 'kettle' },
    { label: 'Design System', suit: 'clubs', art: 'components' },
    { label: 'Design Engineer', suit: 'diamonds', art: 'code' },
  ] satisfies { label: string; suit: Suit; art?: 'kettle' | 'components' | 'code' }[],
  skillsSection: {
    /** The h2 as read by screen readers. */
    title: 'The cards in my hand',
    /** Visual title: four words placed on the table (desktop), two lines (mobile). */
    words: ['The', 'cards', 'in my', 'hand'],
    lines: ['The cards', 'in my hand'],
    listLabel: 'Skills',
    statement: fpo('Over 10 ears of experience Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras libero orci, facilisis non.'),
    /** Mobile only in Figma. */
    body: fpo(
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur faucibus dictum tortor. Nam varius, ligula nec scelerisque varius, elit purus tempus ipsum, vestibulum suscipit enim nisl sed risus. Aliquam non placerat nisi. Maecenas elementum accumsan blandit. Sed neque quam, rhoncus a tincidunt id, mattis faucibus ligula.',
    ),
    cta: 'More About Me',
    ctaHref: '/about',
  },
} as const;
