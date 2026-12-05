# Changelog

## 2026-12-05

### Figma: unlinked values
- Linked every unlinked spacing, size, radius, stroke and color value in Figma to the nearest existing variable (547 layers). New primitive `scale/1`.
- Code: `--scale-1`, `--icon-size-small`, focus ring offset 4px. Re-exported Primitives.

### Phase 1: setup
- Next.js 16 (App Router), React 19, TypeScript, CSS Modules. Motion 15, Lenis 1.3.
- Token pipeline: Figma variables exported to `tokens/figma-variables.json`, code-only tokens in `tokens/code-tokens.json`, generator `npm run tokens` (CSS variables with Desktop and Mobile modes, fluid display type, custom media breakpoints, type classes, typed TS).
- Mona Sans variable via next/font (weight and width axes, italic).
- `Icon` component: Material Symbols SVG at the Figma specs, `npm run icons` / `icon:add`.
- Motion layer: presets, `useFrameLoop`, `damp`, MotionProvider (reduced motion, Lenis on Motion's frame loop).
- `/components` style guide with all foundations: color, typography, spacing, radius, layout, motion (live demos), icons, z-index, opacity, breakpoints.
- Lint rules: tokens only in CSS (Stylelint), no copy in JSX (ESLint), no em dashes (`check:copy`).
- Tests: tokens match Figma at 1920 and 390, axe WCAG A/AA. `figma:compare` tool.
- Docs: CLAUDE.md, README, design tokens, components, motion, pages, content, decisions, FPO.

### Phase 0: Figma clean-up
- Renamed variables and variant properties, fixed footer button surface, matched Mobile text weights to Desktop. See DECISIONS.md.
