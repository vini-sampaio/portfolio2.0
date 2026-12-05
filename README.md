# Vini Sampaio Portfolio

Next.js (App Router) + TypeScript, CSS Modules on tokens generated from Figma, Motion and Lenis.
Project rules for people and agents: [CLAUDE.md](CLAUDE.md).

## Setup

Requires Node 24+.

```bash
npm install
npx playwright install chromium   # once, for tests and Figma comparisons
npm run dev                       # http://localhost:3000
```

- Homepage: `/`
- Style guide (not linked, not indexed): `/components`

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `start` | Production build and server |
| `npm run tokens` | Regenerate CSS variables, breakpoints, type classes and `tokens.ts` from `tokens/*.json` |
| `npm run icons` | Re-download every icon in `src/components/Icon/icons.json` |
| `npm run icon:add -- <name>` | Add a Material Symbol (snake_case name from fonts.google.com/icons) |
| `npm run fpo` | Regenerate `docs/FPO.md` |
| `npm run lint` | ESLint, Stylelint (token-only values) and the em dash check |
| `npm run typecheck` | TypeScript |
| `npm run test` | Playwright: tokens vs Figma at 1920 and 390, axe accessibility |
| `npm run figma:compare -- --figma <png> --url <path> --selector <css>` | Figma vs build, side by side and overlay, in `comparisons/` |
| `npm run figma:compare-set -- tests/figma-refs/<component>.json` | Every variant of a Figma component set vs its demo, with size check |
| `npm run check` | typecheck + lint + test |

`npm run test` and `figma:compare` use a dev server on port 3100 (tests start it automatically).

## Where things live

```
tokens/            Figma export, code-only tokens, generator
assets/<page>/     images per page, assets/index.ts is the only path registry
src/app/           routes (/, /components, /work/[slug] later, /about later)
src/components/    one folder per Figma component, with its .demo.tsx
src/sections/      page sections built from components
src/content/       all copy
src/motion/        motion presets, frame loop, MotionProvider (Lenis)
src/styleguide/    the /components page
src/three/         3D slot (later)
docs/              tokens, components, motion, pages, content, decisions, FPO, changelog
```

## Deploy

Vercel, framework preset Next.js, no extra settings. Every branch gets a preview URL.
