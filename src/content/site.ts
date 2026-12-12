import { fpo } from './fpo';

/** Site-wide copy and navigation. Components read copy from src/content, never from JSX. */
export const site = {
  name: 'Vini Sampaio',
  title: 'Vini Sampaio',
  description: fpo('Senior UI/UX designer who ships scalable and eye catching experiences.'),
  skipLink: 'Skip to content',
  menuLabel: 'Main',
  nav: [
    { id: 'work', label: 'Work', href: '/#work', enabled: true },
    { id: 'about', label: 'About', href: '/about', enabled: true },
    // Lab is planned. Set enabled to true when the page exists.
    { id: 'lab', label: 'Lab', href: '/lab', enabled: false },
  ],
  /** 404 page. digit is drawn on each side of the eye (4, eye, 4); heading is what screen readers read instead. */
  notFound: {
    digit: '4',
    metaTitle: 'Page not found',
    heading: '404, page not found',
    text: 'This page doesn’t exist, or it moved.',
    cta: 'Back to home',
    ctaHref: '/',
  },
  /** Loading screen (first visit of a session): accessible name of its progress bar. */
  loading: { label: 'Loading the site', percent: '{n}%' },
  contact: {
    title: 'Say hi!',
    email: 'hi.vinisampaio@gmail.com',
    copy: 'Copy email',
    copied: 'Copied',
    copyFailed: 'Could not copy the email',
    linksLabel: 'Elsewhere',
    /** Added to the accessible name of links that open in a new tab. */
    newTab: 'opens in a new tab',
    /** enabled: false hides a link (Resume, until the file is ready). */
    links: [
      { id: 'linkedin', label: 'Linkedin', href: 'https://www.linkedin.com/in/vinicius-sampaio/', newTab: true, enabled: true },
      { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/viniplayground', newTab: true, enabled: true },
      { id: 'resume', label: 'Resume', href: fpo('/media/shared/shared-resume-fpo.pdf'), newTab: false, enabled: false },
    ],
  },
} as const;

export type NavItem = (typeof site.nav)[number];
