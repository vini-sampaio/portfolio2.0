# Design tokens

Figma variables are the source. Code reads only generated CSS variables and `src/tokens/tokens.ts`.

```
Figma variables ──(sync-figma-tokens skill)──▶ tokens/figma-variables.json ─┐
                                               tokens/code-tokens.json ─────┼─ npm run tokens ─▶ src/styles/tokens.css
                                                                            │                    src/styles/media.css
                                                                            │                    src/styles/typography.css
                                                                            └──────────────────▶ src/tokens/tokens.ts
```

Never edit the generated files. Last export: see `source.exportedAt` in `tokens/figma-variables.json`.

## Naming

CSS variable = Figma variable name, lowercased, `/` and spaces become `-`.

| Figma | CSS |
|---|---|
| `colors/neutral/1500` | `--colors-neutral-1500` |
| `Titles/titles-secondary` | `--titles-titles-secondary` |
| `Button/Primary/background/hover` | `--button-primary-background-hover` |
| `gap/xl` | `--gap-xl` |
| `display-xl/font-size` | `--display-xl-font-size` |
| `component/button` (radius) | `--component-button` |

Aliases stay aliases: `--titles-titles-secondary: var(--colors-primary-primary)`.

## Collections

| Collection | Modes | Notes |
|---|---|---|
| Primitives | one | `colors/neutral/000…1500`, `colors/primary/primary` (#0000ff), `scale/0…800` (px) |
| Color Semantics | one | Titles, Body, Background, Surface, Stroke, Button (per type, surface and state), Focus ring, Artwork |
| Spacing Semantics | Desktop, Mobile | `gap/*`, `inset/*`, `layout/grid-gutter`, `grid-gutter-extra`, `grid-margin` |
| Radius Semantics | one | `radius/none…xl`, `component/*` |
| Typography Semantics | Desktop, Mobile | per style: font-size, line-height, font-style, letter-spacing |

## Modes and breakpoints

- Desktop values are the default. Below 1024px (`@media (--mobile)`) the Mobile values apply.
- **Fluid type:** in Desktop mode, typography values that differ between modes are generated as
  `clamp(mobile, calc(var(--fluid) * desktop), desktop)`. `--fluid` is 1px when the content column is full width,
  so the exact Figma values apply from about 1424px up and type scales down smoothly to 1024px.
- **Grid margin:** Figma's `layout/grid-margin` is 304px at 1920, which is what a centred 1312px column leaves.
  In code it is fluid: `max(--layout-margin-min, (100vw - 1312px) / 2)`, so it is exactly 304px at 1920.
- **Content column:** `--layout-content-max` (1312px) is derived from the Figma Desktop grid: 12 columns of 80px, 32px gutters.

## Typography

`font-style` variables become `--<style>-font-weight` (Light 300, Regular 400, Medium 500, SemiBold 600) and `--<style>-font-style` (Italic). Each Figma text style becomes a class:

```css
.title { composes: type-display-xl from global; }
```

16 styles: Display XL, L, M, S, H1 to H6, Body L, M, S, Label, Label S, Caption. Weights are the same in both modes (decision 2026-12-05).

## Code-only tokens (`tokens/code-tokens.json`)

| Group | CSS / TS | Why |
|---|---|---|
| font | `--font-family-sans`, `--font-family-mono` | Mona Sans comes from next/font |
| breakpoints | `@media (--desktop)` / `(--mobile)` at 1024px | Figma has no breakpoint variables |
| layout | `--layout-content-max`, `--layout-margin-min` (= grid-gutter-extra), `--fluid` | derived from the Figma grid |
| z-index | `--z-index-base…skip-link` | not in Figma |
| opacity | `--opacity-disabled` 0.45 | from the Button description in Figma |
| icon | `--icon-size`, `icon` in TS | Material Symbols specs from the Figma Button |
| focus | `--focus-ring-width`, `--focus-ring-offset` | not in Figma |
| motion | `--duration-*`, `--ease-*`, `--stagger-*`, `--reveal-distance`; springs and Lenis in TS | not in Figma |

## Excluded

- `Accent/accent-orange (Option B proposal)`: a proposal, left out until decided (`exclude` in code-tokens.json).
- Effect styles: Figma has none, so there are no shadow tokens yet.

## Values in Figma not bound to a variable

Bind these in Figma, or confirm the token to use. Until then components use the token in the right column.

| Where | Figma value | Token used |
|---|---|---|
| My work: gap between title and grid | 79px | `--scale-80` |
| My work: grid gap | 16px | `--gap-md` |
| card-work: image padding | 40px | `--scale-40` |
| card-work: image radius | 24px | `--radius-lg` |
| card-work: outer radius | bound to `scale/32` | `--radius-xl` |
| Button: min width | 164px | (to confirm in Phase 2) |
| Menu: width | 480px | (to confirm in Phase 2) |
