import { fpo } from './fpo';

/** Site-wide copy and navigation. Components read copy from src/content, never from JSX. */
export const site = {
  name: 'Vini Sampaio',
  title: 'Vini Sampaio',
  description: fpo('Senior UI/UX designer who ships scalable and eye catching experiences.'),
  skipLink: 'Skip to content',
  nav: [
    { id: 'work', label: 'Work', href: '/#work', enabled: true },
    { id: 'about', label: 'About', href: '/about', enabled: true },
    // Lab is planned. Set enabled to true when the page exists.
    { id: 'lab', label: 'Lab', href: '/lab', enabled: false },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
