import { assets } from '@assets/index';
import { fpo } from '../fpo';
import type { CaseStudy } from './types';

/**
 * Lix App. Copy and images from the live portfolio page (vinisampaio.com/lix-app-new), up to its
 * Projects section, in the same order. Paragraphs the live page runs together are split with a
 * blank line. The two tool names marked fpo() repeat "FigJam" on the live page, but its tools image
 * shows other tools there (an asset generator and GitHub): to confirm.
 */
const img = assets.workDetail.lixApp;
const tryTheApp = { label: 'Try the app', href: 'https://lix-roan.vercel.app/' };

export const lixApp: CaseStudy = {
  slug: 'lix-app',
  title: 'Lix App',
  summary:
    'Lix is a personal project I developed together with three other talented designers.\n\nWe first built it in 2019 as the final project for a course. Seven years later, I came back to Lix as an MVP experiment: how far can one designer take an idea when AI is part of the team? It turned into an exercise in building and scaling a design system from scratch with AI tools, and it ended with a working prototype.',
  meta: ['2026', 'UI/UX / Design Engineer', 'Personal Project'],
  link: tryTheApp,
  card: {
    description: 'How far can one designer take an idea when AI is part of the team? A design system built from scratch with AI tools, ending in a working prototype.',
    image: img.card,
  },
  mobileBleed: true,
  sections: [
    { type: 'video', vimeoId: '1249150181', title: 'The Lix app: the sign in screen on a phone, over a grid of glowing green lines', ratio: '16 / 9' },
    {
      type: 'blocks',
      columns: 2,
      blocks: [
        {
          title: 'The problem',
          body: 'Waste disposal is a global issue, especially in developing countries like Brazil, the market Lix was designed for. Most major Brazilian cities lack public recycling programs, which leaves recycling up to residents, who are rarely encouraged or taught how to do it.',
        },
        {
          title: 'The solution',
          body: 'Lix rewards people for recycling. Consumers earn discount coupons by bringing recyclables to partner businesses or by requesting a pickup from an independent collector at home.',
        },
      ],
    },
    { type: 'intro', intro: { title: 'Discovery' } },
    {
      type: 'blocks',
      columns: 3,
      blocks: [
        {
          title: '360 View',
          body: 'To check if the initial idea was feasible, a 360° view was conducted. This approach verified the viability, public interest, and available technology.',
        },
        {
          title: 'Persona',
          body: 'After developing some proto-personas based on hypotheses and data, Luíza was chosen as our main proto-persona. She would help guide our next steps.',
        },
        {
          title: 'MVP Canvas',
          body: 'With proto-personas defined and detailed, an empathy map was created to focus more on the product itself. An MVP Canvas was utilized to prioritize the most important features to be applied.',
        },
      ],
    },
    { type: 'image', image: img.discovery, alt: 'Discovery: the viability, desirability and technology triangle, the Luíza proto-persona, and the MVP features grouped in three releases' },
    {
      type: 'intro',
      intro: { title: 'Redesign' },
      detail: {
        title: 'The tools behind the redesign',
        body: 'Seven tools, from the first plan to the live prototype. The ones marked AI did part of the work, every decision went through me.',
      },
    },
    { type: 'image', image: img.tools, alt: 'The tools in order: FigJam, Figma, an asset generator, Spline, Claude, GitHub and Vercel' },
    {
      type: 'blocks',
      columns: 4,
      blocks: [
        { eyebrow: 'Plan · AI · MCP', title: 'FigJam', body: 'Roadmap and build phases.' },
        { eyebrow: 'Design · AI · MCP', title: 'Figma', body: 'Variables, components and wireframes, connected to Claude through Figma MCP.' },
        { eyebrow: 'Assets generation · AI', title: fpo('FigJam'), body: 'The avatars and the video on the confirmation screen.' },
        { eyebrow: '3D', title: 'Spline', body: 'The 3D confirmation model.' },
        { eyebrow: 'Build · AI', title: 'Claude Code', body: 'Spec, tokens, components and screens.' },
        { eyebrow: 'Code', title: fpo('FigJam'), body: 'Version control for the project.' },
        { eyebrow: 'Ship', title: 'Vercel', body: 'Hosts the live prototype.' },
      ],
    },
    {
      type: 'intro',
      intro: { title: 'The Plan' },
      detail: {
        title: 'The plan: from spec to working screens',
        body: 'The 2019 discovery was a starting point, not a spec. I turned it into a full product requirements document.\n\nBefore writing any code, I mapped the build in FigJam: fix the spec first, close the gaps in the design system, wireframe only the complex flows, then build, test and ship.',
      },
    },
    {
      type: 'blocks',
      columns: 3,
      blocks: [
        {
          title: 'Fix the foundations',
          body: 'First, I resolved everything that would cause rework later, including some navigation and accessibility issues. I also worked on some missing elements in the Design System. Then I exported the Figma variables to tokens.json and generated a CSS file with light and dark themes.',
        },
        {
          title: 'Set up the rules',
          body: 'Before the first screen, I set up the project so the AI would work inside clear limits: CLAUDE.md with the rules, React and TypeScript with plain CSS, and the design tokens as the only source of values.',
        },
        {
          title: 'Build and check',
          body: 'With the foundations in place, Claude Code built the app in a deliberate order: base components first, then the core recycling loop, then the pickup flow. Last, both themes went through a contrast checker.',
        },
      ],
    },
    { type: 'image', image: img.roadmap, alt: 'The build roadmap in FigJam, from the spec to shipping' },
    {
      type: 'callout',
      callout: {
        title: 'How I used AI',
        body: 'I planned the build with Claude and had it draw the roadmap in FigJam through Figma MCP. Then I used the board to track progress and keep each phase small enough to review.',
      },
    },
    {
      type: 'blocks',
      columns: 1,
      blocks: [
        {
          title: 'Wireframe complex flows only',
          body: 'I defined the structure of each wireframe and used AI to draft them faster. They mattered most at the start, giving Claude Code a clear reference to build the first pages from. After that, most screens were designed directly in code.',
        },
      ],
    },
    { type: 'image', image: img.wireframe, alt: 'Wireframes of the complex flows' },
    {
      type: 'intro',
      intro: { title: 'Design system: structure and creation', body: 'The system started in Figma and moved into code, where it now lives.' },
    },
    {
      type: 'blocks',
      columns: 1,
      blocks: [
        {
          title: 'Origin in Figma',
          body: 'Figma was where the redesign took shape. I explored ideas there with AI as a coworker, keeping full visibility of everything on the canvas. Those explorations became 153 variables, 20 text styles and 21 components, which initially lived in Figma',
        },
      ],
    },
    { type: 'image', image: img.originInFigma, alt: 'The Lix design system in Figma: variables, text styles and components' },
    {
      type: 'blocks',
      columns: 1,
      blocks: [
        {
          title: 'Token pipeline',
          body: 'The same primitive and semantic structure built in Figma carried over to code unchanged, so both sides speak the same token names. Components only reference semantic tokens like text-primary, which is why dark mode is a swap, not a rebuild.',
        },
      ],
    },
    { type: 'image', image: img.tokens, alt: 'The token pipeline: primitive and semantic tokens shared by Figma and code, in light and dark themes' },
    {
      type: 'blocks',
      columns: 1,
      blocks: [
        {
          title: 'Growing in code',
          body: "Once screens were built in code, code became the source of truth. New screens needed values Figma didn't have yet, so the rule was simple: never invent a value inline. Add it to tokens.json, regenerate, then use it. The spacing scale grew from 5 to 11 steps, and elevation, motion and opacity groups were added.",
          link: { label: 'Components preview page', href: 'https://lix-components.vercel.app/#/', variant: 'secondary' },
        },
      ],
    },
    { type: 'image', image: img.growingInCode, alt: 'The components preview page of the Lix design system in code' },
    {
      type: 'callout',
      callout: {
        title: 'How I used AI',
        body: 'Variables came from Figma through Figma MCP, not copied by hand. I wrote two Claude Code skills: sync-figma-tokens re-syncs variables and guards against the traps that broke the pipeline before (lost alpha values, wrong text weights), and export-figma-icon exports icons as token-ready SVGs. Claude must tell me whenever it adds a token, so every addition to the system is reviewed.',
      },
    },
    {
      type: 'intro',
      intro: { title: 'Project structure: AI as a teammate', body: 'The folder is organized so a human and an AI agent read the same instructions.' },
    },
    {
      type: 'blocks',
      columns: 4,
      blocks: [
        { title: 'CLAUDE.md', body: 'For the AI agent, read automatically. Stack, the no-hardcode rule, how to add tokens, component conventions, theming, navigation.' },
        { title: 'README.md', body: 'For humans. Where things live and how to change a design value.' },
        { title: 'app-spec.md', body: 'For both. Personas, domain model, flows and every screen state.' },
        { title: 'SKILL.md × 2', body: "For the agent. Repeatable workflows, with the gotchas written down so they don't happen twice." },
      ],
    },
    { type: 'image', image: img.folderOrganization, alt: 'The project folder: CLAUDE.md, README.md, app-spec.md and two skills' },
    {
      type: 'blocks',
      columns: 1,
      blocks: [
        {
          title: 'The mother of all rules',
          body: 'CLAUDE.md holds the project’s one non-negotiable rule: no hardcoded values, only tokens. Claude reads it every session. When it needs a value that doesn’t exist, it adds the token and flags it to me, so the system grows without drifting.',
        },
      ],
    },
    { type: 'image', image: img.rules, alt: 'The no hardcoded values rule in CLAUDE.md' },
    {
      type: 'intro',
      intro: {
        title: 'Designing in code',
        body: 'Figma got the foundations. The screens were composed directly in code, using the wireframes as reference, and refined until they met my quality bar.',
      },
    },
    { type: 'image', image: img.designingInCode, spaceAbove: 'xl', alt: 'Lix screens composed in code' },
    {
      type: 'callout',
      callout: {
        title: 'How I used AI',
        body: 'Spec, tokens and components go in; a working screen comes out. Then the real design work starts: reviewing on the phone, giving specific feedback, and pushing back until it feels right. Claude writes the code; the decisions stay mine.',
      },
    },
    {
      type: 'intro',
      intro: {
        title: 'The new Lix',
        body: 'The project is getting real. I set the visual direction, made the product and accessibility calls, and held the quality bar. AI sped up the rest: writing the spec, pulling tokens, and scaffolding components and screens. Together, we moved at a speed one designer couldn’t reach alone.',
        link: { ...tryTheApp, variant: 'primary' },
      },
    },
    { type: 'image', image: img.theNewLix, spaceAbove: 'xl', alt: 'Five screens of the new Lix app: scan, discard map, points, sign in and point earned' },
  ],
};
