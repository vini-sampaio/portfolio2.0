import { assets } from '@assets/index';
import { fpo } from '../fpo';
import type { CaseStudy } from './types';

/**
 * The Work Detail template (Figma Desktop-project 126:3931, Mobile-project 126:4322), all FPO.
 * To start a case study: copy this file to <slug>.ts, change the slug, replace the copy and the
 * assets (assets/work-detail/<slug>/), and add it to caseStudies in index.ts. See docs/CONTENT.md.
 */
const image = assets.workDetail.template.gallery01;
const imageAlt = fpo('A hand holding a phone with the Lix sign in screen');

const block = {
  eyebrow: fpo('Lix is a personal project I developed together'),
  title: fpo('Lix is a personal project I developed together'),
  body: fpo(
    'We first built it in 2019 as the final project for a course. Seven years later, I came back to Lix as an MVP experiment: how far can one designer take an idea when AI is part of the team? It turned into an exercise in building and scaling a design system from scratch with AI tools, and it ended with a working prototype.',
  ),
};
const longBody = fpo(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat',
);
const plainBlock = { title: fpo('Lorem ipsum dolor sit amet, consectetur'), body: longBody };
const chapterBody = fpo('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,');

export const template: CaseStudy = {
  slug: 'template',
  noindex: true,
  title: fpo('Audi Vehicle Detail Page'),
  summary: fpo(
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque volutpat auctor cursus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque volutpat',
  ),
  meta: [fpo('2026'), fpo('Design Engineer'), fpo('UX/UI')],
  card: { description: fpo('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras libero orci, facilisis non tristique ut, tincidunt eu nisl.'), image: assets.shared.workCardPhoneFpo },
  sections: [
    { type: 'image', image, alt: imageAlt },
    {
      type: 'intro',
      intro: { title: fpo('Lorem ipsum dolor sit amet, consectetur'), body: chapterBody },
      detail: {
        title: fpo('Lorem ipsum dolor sit amet, consectetur'),
        body: longBody,
      },
    },
    { type: 'blocks', columns: 3, blocks: [{ ...plainBlock, eyebrow: plainBlock.title }, { ...plainBlock, eyebrow: plainBlock.title }, { ...plainBlock, eyebrow: plainBlock.title }] },
    { type: 'image', image, alt: imageAlt },
    { type: 'blocks', columns: 2, blocks: [block, block] },
    { type: 'image', image, alt: imageAlt },
    { type: 'intro', intro: { title: fpo('Lorem ipsum dolor sit amet, consectetur') } },
    { type: 'blocks', columns: 3, blocks: [plainBlock, plainBlock, plainBlock] },
  ],
};
