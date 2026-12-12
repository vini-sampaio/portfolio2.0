import { template } from './_template';
import { audi } from './audi';
import { cheftime } from './cheftime';
import { chevroletLatam } from './chevrolet-latam';
import { chevyEv } from './chevy-ev';
import { gmLive } from './gm-live';
import { lixApp } from './lix-app';
import { oliverPress } from './oliver-press';
import { theBar } from './the-bar';
import type { CaseStudy } from './types';

export type { CaseStudy, CaseStudySection } from './types';

/**
 * Case studies, in homepage order. Each one is a content file in this folder plus an asset folder,
 * created by copying _template.ts (docs/CONTENT.md). They appear in project lists and at /work/<slug>.
 */
export const caseStudies: CaseStudy[] = [gmLive, lixApp, audi, chevroletLatam, theBar, chevyEv, cheftime, oliverPress];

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
  /** Mobile: the group of dots under the Other Projects cards; each dot is named by its project. */
  projectDots: 'Choose a project',
  /**
   * Label of the button drawn in each project card, naming the project. It is also the card link's
   * accessible name, so the visible label and the name always match (WCAG 2.5.3).
   */
  cardCta: (title: string) => `See ${title}`,
} as const;
