/** Copy for the /components style guide. */
export const styleguide = {
  meta: {
    title: 'Components',
    description: 'Living style guide: every foundation and component, rendered from the real code.',
  },
  title: 'Components',
  intro:
    'Every foundation and component on the site, rendered from the real code. Tokens are generated from the Figma variables, so this page always shows what the site uses.',
  source: 'Source: Figma file Portfolio Homepage, exported',
  navLabel: 'Style guide sections',
  groups: { foundations: 'Foundations', components: 'Components' },
  labels: {
    desktop: 'Desktop',
    mobile: 'Mobile',
    value: 'Value',
    alias: 'Alias',
    token: 'Token',
    size: 'Size',
    lineHeight: 'Line height',
    weight: 'Weight',
    letterSpacing: 'Letter spacing',
    italic: 'italic',
    play: 'Play',
    reset: 'Reset',
    replay: 'Play again',
    reducedMotion: 'Reduced motion is on, so the demos jump to their end state.',
    fullWidth: 'Open the full-width preview',
  },
  preview: {
    title: 'Section previews',
    description: 'Section components at full page width, for review and Figma comparison.',
  },
  demos: {
    button: {
      label: 'More About Me',
      note: 'The default column is live: hover, press and tab to it. Hover, pressed and focus columns are forced for review.',
      surfaces: { white: 'On white', blue: 'On blue', black: 'On black' },
      iconAndSize: 'Icon and size',
    },
    eye: {
      note: 'Move the pointer around: each pupil aims from its own eye, so they cross when the pointer is between them. Stay still for 1.5 seconds and the irises shrink.',
      sizes: { hero: 'Hero size', menu: 'Menu size' },
    },
    menu: {
      note: 'The live menu is at the top of this page: scroll to see it stick and turn compact. Below are both states with every item, Lab included, as in Figma (the live menu hides Lab until the page exists), and the button states forced for review.',
      states: { default: 'Default', compact: 'Compact', hover: 'Button hover', focus: 'Button focus' },
    },
    footer: {
      note: 'The live footer is at the bottom of this page. Copy email confirms for two seconds. Resize below 1024px for the mobile layout.',
    },
    cardSuit: {
      note: 'Every suit at the Figma component size. The skill cards use them at 56px.',
      surface: 'On black',
    },
    scalableIcon: {
      note: 'The first badge is live: hover it and the brackets turn a quarter, landing on the Figma hover state. The second is forced to hover.',
      states: { default: 'Default (live)', hover: 'Hover (forced)', mobile: 'Mobile size' },
      surface: 'On blue',
    },
    skills: {
      note: 'The four skill cards from the homepage. The scroll animation that throws them on the table belongs to the homepage section.',
      homepage: 'Homepage cards',
      figmaDefault: { title: 'Figma default: empty image slot', label: 'Lorem Ipsum' },
    },
    proximity: {
      note: 'Move the pointer over the letters: the closest grow heavier and wider, then settle back. The same effect runs on the homepage headline. Not a Figma component: it comes from the annotation on the hero title.',
      surface: 'Display L on blue',
      sample: 'The cards in my hand',
    },
    workHero: {
      note: 'Section components are designed at 1920px. Here they fit the column; open the full-width preview to see them as on a page.',
      title: 'Audi Vehicle Detail Page',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque volutpat auctor cursus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque volutpat',
      meta: ['2026', 'Design Engineer', 'UX/UI'],
    },
    workIntro: {
      note: 'Both blocks, then the intro title alone (as the second chapter on the Figma project page).',
      intro: {
        title: 'Lorem ipsum dolor sit amet, consectetur',
        body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,',
      },
      detail: {
        title: 'Lorem ipsum dolor sit amet, consectetur',
        body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat',
      },
    },
    contentBlocks: {
      note: 'Columns 1 to 4 with the eyebrow, then 3 columns without it. Below 1024px the blocks stack.',
      columns: 'columns',
      noEyebrow: '3 columns, no eyebrow',
      block: {
        eyebrow: 'Lix is a personal project I developed together',
        title: 'Lix is a personal project I developed together',
        body: 'We first built it in 2019 as the final project for a course. Seven years later, I came back to Lix as an MVP experiment: how far can one designer take an idea when AI is part of the team? It turned into an exercise in building and scaling a design system from scratch with AI tools, and it ended with a working prototype.',
      },
    },
    myWork: {
      note: 'Desktop: three cards, the first forced to hover as in Figma (the others are live). Below 1024px: swipe the cards; the dots follow.',
      projects: [
        { title: 'Lorem ipsum dolor', href: '/components/preview#component-my-work' },
        { title: 'Dolor sit amet', href: '/components/preview#component-my-work' },
        { title: 'Consectetur adipiscing', href: '/components/preview#component-my-work' },
      ],
    },
    cardWork: {
      note: 'Desktop: the first card is live, hover or tab to it and the image lifts to show the text. The second is forced to hover, with the Figma desktop text. Below 1024px the card is always open, as in the Figma mobile variant (the first card has the Figma mobile text).',
      states: { default: 'Default (live)', hover: 'Hover (forced)' },
      surface: 'On white, like the My work section',
      title: 'Lorem ipsum dolor',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras libero orci, facilisis non tristique ut, tincidunt eu nisl.',
      descriptionLong:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras libero orci, facilisis non tristique ut, tincidunt eu nisl. Curabitur accumsan eget diam eu mollis. Ut auctor pharetra lectus.',
      cta: 'See Lorem ipsum dolor',
      href: '/components#component-card-work',
    },
  },
  sections: {
    color: {
      id: 'color',
      title: 'Color',
      description: 'Semantic colors alias the primitives. Components use the semantic names only.',
      primitives: 'Primitives',
    },
    typography: {
      id: 'typography',
      title: 'Typography',
      description:
        'Mona Sans variable. Between 1024px and 1920px display sizes scale with the content column; below 1024px the Mobile values apply. Resize the window to see both modes.',
      sample: 'Designer who ships scalable and eye catching experiences',
      shortSample: 'The cards in my hand',
    },
    spacing: {
      id: 'spacing',
      title: 'Spacing',
      description: 'Gap and inset tokens, with their Desktop and Mobile values.',
    },
    radius: {
      id: 'radius',
      title: 'Radius',
      description: 'Corner radius tokens.',
    },
    layout: {
      id: 'layout',
      title: 'Layout',
      description:
        'Desktop: 12 columns of 80px with 32px gutters, a 1312px content column, and margins that grow to 304px at 1920px. Mobile: 4 columns, 24px margins, 16px gutters.',
      scale: 'Scale (primitives)',
    },
    motion: {
      id: 'motion',
      title: 'Motion',
      description:
        'Fun and playful, always smooth. Transform and opacity only. Durations, easings, springs and stagger all come from tokens.',
      duration: 'Duration',
      ease: 'Easing',
      spring: 'Spring',
      stagger: 'Stagger',
    },
    icons: {
      id: 'icons',
      title: 'Icons',
      description: 'Material Symbols, downloaded as SVG at the specs of the icon in the Figma Button.',
      specs: 'Specs',
    },
    other: {
      id: 'other',
      title: 'Z-index, opacity and breakpoints',
      description: 'Code-only tokens. Figma has no variables for these.',
    },
    components: {
      id: 'components',
      title: 'Components',
      description: 'Each component with all its variants and states. Added as they are built.',
      empty: 'No components yet. They arrive in Phase 2, starting with Button.',
    },
  },
} as const;
