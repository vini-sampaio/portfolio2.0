# Changelog

## 2026-12-05

### Phase 2, batch 2: eye, Menu, Footer
- `HomeEye` with cursor follow and idle iris, one shared controller and frame loop. Tokens `motion.eye`, `--eye-iris-idle-scale`.
- `Menu` (sticky, compact on scroll, Motion layout resize), `MenuBar`, `MenuButton`, `MenuSpacer`, `--menu-clearance`. In the root layout.
- `Footer` with Copy email (clipboard, Copied state, status announcement). In the root layout. Icon `check` added.
- Figma: compact desktop Menu label fixed (Work to Lab).
- Fixes: tertiary Button min width, style guide grids on mobile, hydration of the reduced-motion note, grid margin relative to the container.
- Tests: menu states and position, menu focus ring, eye follow and idle, footer copy, no console errors with and without reduced motion. Axe skips only marked contrast exceptions.
- `figma:compare-set` tolerance option.

### Phase 2, batch 1: Button
- `Button` with every Figma variant: variant, surface, state, icon, size; link and button rendering; loading and disabled states.
- Demo on `/components` (all 54 variant, surface and state combinations, plus icon and size), forced states via `data-force-state`.
- Tokens: `--motion-scale-press`, `--motion-scale-hover`, `--ease-linear`, `--z-index-below`.
- `npm run figma:compare-set`: compares every variant of a component set against the demo. Button: 69 variants, all sizes match Figma.
- Tests: focus ring, inverse ring, icon-only name, loading, disabled.
- Style guide uses the minimum page margin so wide demos fit.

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
