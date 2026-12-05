# Vini Sampaio Portfolio

Personal portfolio of a Senior UI/UX designer. Next.js (App Router), React, TypeScript, CSS Modules on generated CSS variables, Motion for animation, Lenis for smooth scroll. 3D (React Three Fiber) comes later. English only. Hosted on Vercel.

The site will keep changing long after launch. Build for maintainability, not just speed.

Next.js specifics for the installed version: read `AGENTS.md` and `node_modules/next/dist/docs/` before using a Next API you are unsure about.

## Figma is the source of truth

- File: `ZnL6O2Gvv6FC5g8Q691sv1` (Portfolio Homepage). **Design** page: final layouts. **Components** page: every component with variants and states.
- Frames: Desktop-home `74:1202`, Mobile-home `133:263`, Desktop-about `148:6090`, Mobile-about `165:995`, Desktop-project `126:3931`, Mobile-project `126:4322`.
- Use the Figma MCP for every component and section: `get_design_context` (load the figma-design-to-code skill first), `get_variable_defs`, `get_metadata`, `get_screenshot`.
- **Read the annotations on a node before building it.** They arrive as `data-annotations` / `data-prompt-annotations` in `get_design_context`. Treat them as requirements for behaviour.
- **Where an annotation's numbers disagree with Figma (sizes, spacing, timings), Figma wins.** Behaviour comes from the annotation. Every number either comes from a token or becomes one. See `docs/DECISIONS.md`.
- Token names follow Figma variable names. Component names and props mirror Figma component names and variant properties (see Naming).

## The one rule: no hardcoding

- **Design values** (color, type, spacing, radius, shadow, breakpoints, z-index, opacity, durations, easings, springs, stagger) come from tokens. No hex, no px, no ms typed in a component. Stylelint and ESLint enforce this.
- **Copy** lives in `src/content/`. Never write text in JSX (ESLint `react/jsx-no-literals`). Alt text and aria labels are copy too.
- **Asset paths** go through `assets/index.ts`. Never import an asset by path in a component.
- **Behaviour numbers** (follow radius, smoothing factor, idle delay) become motion tokens in `tokens/code-tokens.json`, not constants in a component.

### Tokens

- `tokens/figma-variables.json`: raw export of all Figma variables, modes and grids. Re-export with the `sync-figma-tokens` skill; never hand-edit.
- `tokens/code-tokens.json`: what Figma has no variables for (motion, z-index, breakpoints, opacity, icon specs, layout derivations). Edit here.
- `npm run tokens` generates `src/styles/tokens.css`, `media.css`, `typography.css` and `src/tokens/tokens.ts`. **Never edit generated files.**
- CSS variable name = Figma name lowercased, `/` and spaces to `-`: `Button/Primary/background/hover` → `--button-primary-background-hover`, `gap/xl` → `--gap-xl`.
- Use semantic tokens in components (`--titles-titles-secondary`), not primitives (`--colors-primary-primary`). Only the style guide chrome may use primitives.
- Text styles: `composes: type-h2 from global;` in a CSS module. Never set font-size or weight by hand. When a text style changes at the breakpoint, `composes` can't go inside the media query: set font-size, font-weight, letter-spacing and line-height from the other style's tokens (`var(--label-font-size)` etc.).
- Breakpoints in CSS: `@media (--desktop)`, `@media (--mobile)`, `@media (--hover)`, `@media (--motion-ok)`.
- Missing a value? Add it to `code-tokens.json` (or ask for a Figma variable), run `npm run tokens`, then use it. Say which token you added.

## Naming

- Components: one folder per Figma component, Figma name in PascalCase: `card-work` → `CardWork`, `_home_eye` → `HomeEye`, `Work-Hero` → `WorkHero`. A leading `_` in Figma means internal; it lives inside its parent's folder unless reused.
- Page sections that are Figma frames, not components (homepage hero, skills): `src/sections/<page>/<Section>/`. They compose components; hand-placed Figma layers become `composition` tokens (`--<section>-*`).
- Props mirror Figma variant properties (all lowercase in Figma): `variant`, `surface`, `size`, `icon`, `label`.
  - `device` variants are breakpoints, not props.
  - `state` hover, pressed and focus are CSS states, not props. Only `disabled` and `loading` are props.
- Assets: `<page>-<section>-<subject>[-<variant>][-fpo].<ext>`, lowercase kebab case (see `docs/CONTENT.md`).
- CSS module classes: camelCase.

## Reuse before you create

Check `src/components/` and `/components` first. Compose existing components; extend one with a prop only when Figma has that variant.

**Definition of done for a component:**
1. Built from `get_design_context` plus annotations, tokens only, copy from content.
2. `Component.demo.tsx` shows every variant and state, registered in `src/styleguide/registry.ts`, visible on `/components`.
3. Keyboard and screen reader checked; `npm run test` passes (includes axe).
4. Compared with the Figma screenshot (`npm run figma:compare`).
5. Row updated in `docs/COMPONENTS.md`.

## Desktop first

Build each section at 1920 first, then adapt from the mobile frame. One breakpoint at 1024px: below it Mobile mode and mobile layouts. From 1024 to 1920 the content column caps at 1312px and display type scales fluidly (generated `clamp()`), reaching the exact Figma values at 1920.

## Motion

- Fun and playful, always smooth: springs, a touch of overshoot on interactions, staggered reveals, hover micro-interactions.
- Animate transform and opacity only. Documented exceptions in `docs/MOTION.md` (hero proximity headline).
- All durations, easings, springs, stagger and behaviour values come from motion tokens (`@/motion`). Never inline.
- Per-frame effects use `useFrameLoop` (Motion's shared frame loop), read layout first then write, and stop when settled.
- Scroll programmatically through Lenis (`useLenis`), never `window.scrollTo`.
- Never render different markup on server and client for reduced motion (hydration mismatch): branch in CSS with `@media (--reduced-motion)`.
- Respect `prefers-reduced-motion`: `MotionConfig reducedMotion="user"` keeps fades and drops movement; Lenis is off; CSS transitions on transform go inside `@media (--motion-ok)`.
- 3D: lazy-loaded through `SceneSlot`, never blocks first paint.

## Accessibility

- Semantic HTML, real `<button>` and `<a>`, one `<h1>` per page, landmarks, skip link.
- Full keyboard navigation and a visible focus ring (`:focus-visible` token ring; never remove it without a replacement).
- Alt text from content; decorative graphics `aria-hidden`.
- WCAG AA contrast. Known accepted exception: blue on black ("Say hi!" in the footer, black words on blue in About), see `docs/DECISIONS.md`. Mark such elements with `data-contrast-exception="<reason>"`; axe skips only those.

## Performance

- Code split per route (App Router does it); lazy-load anything heavy below the fold, always 3D.
- `next/image` for every raster image with correct sizes; fonts through `next/font` (Mona Sans variable, self-hosted).
- No layout thrashing: transforms and opacity, batched reads and writes.

## Workflow

- Work page by page and section by section, in the order in `docs/PAGES.md`.
- **After each section, show a Figma comparison and wait for review** before the next one.
- Small, descriptive commits on a branch, never directly on `main`.
- Run `npm run check` (types, lint, tests) before committing.

## Keep the docs current

Update the relevant doc whenever something changes, in the same commit:
- `docs/DESIGN-TOKENS.md` tokens and the Figma mapping · `docs/COMPONENTS.md` inventory · `docs/MOTION.md` motion · `docs/PAGES.md` page status · `docs/CONTENT.md` content and assets · `docs/DECISIONS.md` every decision where Figma, annotations and rules disagreed · `docs/CHANGELOG.md` every change · `docs/FPO.md` via `npm run fpo`.

## Copy

- **Never use em dashes** in any copy (`npm run check:copy` fails on them).
- Mark placeholder copy with `fpo('...')` and placeholder assets with `-fpo`, then run `npm run fpo`.

## Scripts

`npm run dev` · `tokens` · `icons` / `icon:add -- <name>` · `fpo` · `lint` · `typecheck` · `test` · `figma:compare -- --figma tests/figma-refs/<name>.png --url / --selector "<css>"` (`--keep-menu yes` when the frame includes the menu) · `figma:crop` (cut a section out of a full-page Figma screenshot) · `check`
