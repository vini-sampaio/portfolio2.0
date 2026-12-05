import { fpo } from '../fpo';

/**
 * Case studies. Each one is a content file in this folder plus an asset folder,
 * created by copying the template (docs/CONTENT.md). Filled in Phase 4.
 */
export const caseStudies = [] as const;

/** Copy shared by every case study page. */
export const workDetail = {
  /** Accessible name of the year, role and discipline list in the hero. */
  metaLabel: 'Project details',
  /** Title of the My work section at the end of a case study. */
  otherProjects: 'Other Projects',
  /** Label of the button drawn in each project card (Figma text, to confirm). */
  cardCta: fpo('More About Me'),
} as const;
