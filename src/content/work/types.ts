import type { StaticImageData } from 'next/image';
import type { WorkLinkData } from '@/components/WorkLink';
import type { WorkContentBlock } from '@/components/WorkContentBlocks';
import type { WorkIntroBlock } from '@/components/WorkIntroSection';
import type { WorkCalloutBlock } from '@/components/WorkCallout';

/** One section of a case study page, in page order (Figma Desktop-project 126:3931). */
export type CaseStudySection =
  /** Full-width image between sections (Figma "image" frame). alt from content; decorative images use ''. */
  | { type: 'image'; image: StaticImageData; alt: string; /** Extra space above the image: inset/xl ('xl-desktop': desktop only). */ spaceAbove?: 'xl' | 'xl-desktop' }
  /** Several images that appear together when scrolled into view. bleed: full page width, square corners. */
  | { type: 'images'; images: { image: StaticImageData; alt: string }[]; bleed?: boolean; spaceAbove?: 'xl' }
  /** A Vimeo video in the image frame. ratio: the video's width / height, as CSS aspect-ratio ("16 / 9"). */
  | { type: 'video'; vimeoId: string; title: string; ratio: string; /** Extra space above the video: inset/xl. */ spaceAbove?: 'xl' }
  /** how-i-used-ai (Figma 583:1584): an outlined card with a title and text side by side. */
  | { type: 'callout'; callout: WorkCalloutBlock }
  /** work-intro-section: opens a chapter. */
  | { type: 'intro'; intro: WorkIntroBlock; detail?: WorkIntroBlock; /** Small images beside the intro (the Chevrolet flags). */ media?: { image: StaticImageData; alt: string }[] }
  /** work-content-blocks: 1 to 4 columns of text blocks. */
  | { type: 'blocks'; columns: 1 | 2 | 3 | 4; blocks: WorkContentBlock[] };

export type CaseStudy = {
  /** URL segment: /work/<slug>. */
  slug: string;
  title: string;
  /** Hero summary under the title. */
  summary: string;
  /** Hero details, in order: year, role, discipline. */
  meta: string[];
  /** Optional link under the hero details ("Try the app"). */
  link?: WorkLinkData;
  /** How the study appears in project lists (homepage My work, Other Projects). */
  card: { description: string; image: StaticImageData };
  sections: CaseStudySection[];
  /** Keep out of search engines (the template). */
  noindex?: boolean;
  /** Mobile: every image spans the full page width with square corners. */
  mobileBleed?: boolean;
};
