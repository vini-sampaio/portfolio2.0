import { fpo } from '../fpo';
import { template } from './_template';
import { audi } from './audi';
import { chevroletLatam } from './chevrolet-latam';
import { gmLive } from './gm-live';
import { lixApp } from './lix-app';
import type { CaseStudy } from './types';

export type { CaseStudy, CaseStudySection } from './types';

/**
 * Case studies, newest first. Each one is a content file in this folder plus an asset folder,
 * created by copying _template.ts (docs/CONTENT.md). They appear in project lists and at /work/<slug>.
 */
export const caseStudies: CaseStudy[] = [gmLive, lixApp, audi, chevroletLatam];

/** Every page under /work: the case studies plus the template (noindex, never listed). */
export const workPages: CaseStudy[] = [...caseStudies, template];

/** Copy shared by every case study page. */
export const workDetail = {
  /** Accessible name of the year, role and discipline list in the hero. */
  metaLabel: 'Project details',
  /** Added to the accessible name of links that open in a new tab. */
  newTab: 'opens in a new tab',
  /** Title of the My work section at the end of a case study. */
  otherProjects: 'Other Projects',
  /** Label of the button drawn in each project card (Figma text, to confirm). */
  cardCta: fpo('More About Me'),
} as const;
