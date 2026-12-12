import { assets } from '@assets/index';
import { fpo } from './fpo';

/** A statement line: words, and slots where the hero places a graphic. tone dark: Titles/titles-primary (Figma). */
export type AboutLinePart = string | { slot: 'clock' | 'globe' | 'brands' | 'cats' };
/** proximity: the words react to the pointer like the homepage headline (ProximityText). */
export type AboutLine = { parts: AboutLinePart[]; tone?: 'dark'; proximity?: boolean };

/** A node of the skills graph. hub: a topic's main node (it grows while its topic is shown). */
export type GraphNode = { id: string; label: string; hub?: boolean };
export type GraphLink = [string, string];

/**
 * Graph words (Figma 495:6153). Each topic has a hub; its words hang from it. Personal words are
 * loose: a few pairs and one or two left unconnected at the edges. Cross-links from the Figma notes
 * tie the clusters together ("Design systems" and "Lix" are added so those links exist).
 */
const hubs = ['Experience', 'Design', 'Process', 'Toolkit'];
const leaves: Record<string, string[]> = {
  Experience: ['Honda', 'Acura', 'Audi', 'GM', 'AstraZeneca', 'Sanofi', 'Whirlpool', 'Automotive', 'Healthcare', 'Consumer goods', 'Dentsu Studio', 'Banner production'],
  Design: ['Design systems', 'Component libraries', 'Design tokens', 'Scaling', 'Brand migration', 'Visual design', 'Typography', 'Color', 'Design engineering', 'Handoff', 'Code'],
  Process: ['Research', 'Context', 'User', 'Problem framing', 'Discovery', 'Staging review', 'QA', 'AI workflows'],
  Toolkit: ['Claude', 'Claude Code', 'Figma', 'Figma MCP', 'Figma plugin', 'Figma Make', 'Supabase', 'Motion', '3D', 'Image editing', 'Obsidian'],
};
/** Not tied to a hub: personal words, and Lix (a bridge between design systems and Brazil). */
const loose = ['Lix', 'Brazil', 'Portuguese', 'Canada', 'English', 'Running', 'Marathon', 'Cooking', 'Reading'];
const graphNodes: GraphNode[] = [
  ...hubs.map((h) => ({ id: h, label: h, hub: true })),
  ...Object.values(leaves).flat().map((l) => ({ id: l, label: l })),
  ...loose.map((l) => ({ id: l, label: l })),
];
const graphLinks: GraphLink[] = [
  ...Object.entries(leaves).flatMap(([hub, ls]) => ls.map((l) => [hub, l] as GraphLink)),
  // cross-links (Figma notes)
  ['Honda', 'Design systems'],
  ['Figma plugin', 'Design engineering'],
  ['Claude', 'AI workflows'],
  ['AI workflows', 'Research'],
  ['Figma MCP', 'Design engineering'],
  ['Lix', 'Design systems'],
  ['Lix', 'Brazil'],
  ['Supabase', 'Staging review'],
  // Obsidian bridges the toolkit and personal life
  ['Obsidian', 'Reading'],
  // personal: loose pairs; Cooking, Running and Marathon float at the edges
  ['Brazil', 'Portuguese'],
  ['Canada', 'English'],
  ['Running', 'Marathon'],
];

/** A references line: words, and slots that hold an inline image (1 to 4, see --about-refs-slot-*). */
export type RefsLinePart = string | { slot: 1 | 2 | 3 | 4 };

/** About page copy (Figma Desktop-about 148:6090, Mobile-about 165:995). */
export const about = {
  meta: { title: 'About me', description: fpo('Ten years designing for global brands, with two cats supervising.') },
  topics: {
    /** Accessible name of the topic list and of the dots. {n}, {total} and {title} are filled in. */
    label: 'Skills and experience',
    counter: '{n}/{total}',
    dotLabel: 'Go to topic {n}: {title}',
    /** Figma 415:5876. Each topic is tied to a hub of the graph. */
    items: [
      {
        hub: hubs[0],
        title: 'Work experience',
        body: 'For over 10 years, I’ve worked on UI/UX for leading brands in automotive, healthcare and consumer goods, including Honda, Acura, Audi, GM, AstraZeneca, Sanofi and Whirlpool.',
      },
      {
        hub: hubs[1],
        title: 'What I do',
        body: 'I have strong experience managing and scaling design systems, and my background as a visual designer helps me raise the visual quality of every project. On top of that, my design engineering skills bridge the gap between design and development.',
      },
      {
        hub: hubs[2],
        title: 'How I work',
        body: "Especially now with AI, context is what holds the whole process together. That's why I put a lot of weight on research, so I deeply understand the problem and, above all, the user.",
      },
      {
        hub: hubs[3],
        title: 'Skills and tools',
        body: 'Claude is my main tool for research, design and code. Figma is still where I explore early ideas, since nothing beats a canvas for trying things quickly. I also work with motion, 3D and image editing.',
      },
    ],
    /** Obsidian-style graph (Figma annotation; words from Figma 495:6153). */
    graph: { nodes: graphNodes, links: graphLinks },
  },
  references: {
    intro: fpo('On top of my professional path, I still think'),
    /** Same wording on desktop and mobile (mobile follows desktop); only the line breaks differ. Each is read once by screen readers. */
    desktop: {
      statement: fpo('my references are products of my experiences'),
      /** Figma's spaces are kept (they place the lines); slots hold the inline images. */
      lines: [['   my', { slot: 1 }, 'references'], ['are products', { slot: 2 }], ['of', { slot: 3 }, 'my '], ['experiences']] satisfies RefsLinePart[][],
    },
    mobile: {
      statement: fpo('my references are products of my experiences'),
      lines: [['my', { slot: 1 }], ['references', { slot: 2 }], ['are products'], [{ slot: 3 }, 'of my'], ['experiences', { slot: 4 }]] satisfies RefsLinePart[][],
    },
  },
  hero: {
    title: 'About me',
    /** The statement as read by screen readers (the visual lines are decorative copies). */
    statement: '10+ years designing. Global brands. 2 cats supervising.',
    lines: [
      { parts: ['10+', { slot: 'clock' }, 'years'], proximity: true },
      { parts: ['designing'], proximity: true },
      { parts: ['Global', { slot: 'globe' }], tone: 'dark', proximity: true },
      { parts: [{ slot: 'brands' }, 'Brands'], tone: 'dark', proximity: true },
      { parts: ['2 cats', { slot: 'cats' }], proximity: true },
      { parts: ['supervising'], proximity: true },
    ] satisfies AboutLine[],
    brands: {
      label: 'Brands I worked with',
      /** Accessible name of each dot; {n} and {total} are filled in. */
      dotLabel: 'Show brand {n} of {total}',
      /** Placeholder: one logo from Figma, repeated for the eight dots until the real logos arrive. */
      items: [{ name: 'Cadillac', logo: assets.about.heroBrands.cadillac }, { name: 'AstraZeneca', logo: assets.about.heroBrands.astrazeneca }, { name: 'Honda', logo: assets.about.heroBrands.honda }, { name: 'Audi', logo: assets.about.heroBrands.audi }, { name: 'Whirlpool', logo: assets.about.heroBrands.whirlpool }, { name: 'Acura', logo: assets.about.heroBrands.acura }, { name: 'Chevrolet', logo: assets.about.heroBrands.chevrolet }, { name: 'Sanofi', logo: assets.about.heroBrands.sanofi }],
    },
  },
} as const;
