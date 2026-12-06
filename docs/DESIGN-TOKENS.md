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
  In code it is fluid: `max(--layout-margin-min, (100% - 1312px) / 2)`, so it is exactly 304px in a 1920px page. `100%` is the containing block, so it works inside narrower containers too (as padding).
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

## Composition tokens (`composition` in code-tokens.json)

Layers Figma places by hand (no auto layout) are measured in the Figma frames at 1920 and 390 and stored as tokens, so no section hardcodes them. Values are shared or `{ desktop, mobile }`; sizes inside text are em of that text. Emitted as `--<group>-<name>`.

| Group | Tokens |
|---|---|
| `about` | top, title-gap, bottom; line-gap-1 to 4; per graphic (clock, globe, card, cat-1, cat-2) slot, x, y, size (em of the statement); card width, height, radius; brand-logo-top, brand-dots-bottom |
| `about-refs` | top, intro-gap, bottom; image-size; slot-1 to 4 width, inset, top (em of the statement); float-1 to 8 x, y (image centre from the statement's top centre, em); line-height-mobile |
| `about-topics` | card-inset, card-height, text-inset, text-width, graph-left, graph-top (mobile), active-scale, word-color, dot-color, link-color, blocks-*, graph-x, graph-width, graph-offset |
| `skills` | `table-height`, `statement-width`, `bottom`; per card `card-N-x`, `-y`, `-rotate`; `stack-x`, `stack-y`; per word `word-N-x`, `-y`; mobile row `mobile-rotate-odd`, `-even`, `mobile-even-drop`, `mobile-inset`, `mobile-gap` |
| `hero` | `menu-start-min` (`inset/lg`, mobile `inset/sm`), `menu-gap` (`gap/md`, mobile `gap/xl`), `lines` (4, mobile 5) for the vertical centring, badge and eye slots: `badge-slot`, `badge-inset`, `badge-top`, `badge-size`, `eye-slot`, `eye-inset`, `eye-top`, `eye-width`, `eye-lead-gap`, `eye-lead-top` |

`--frame-unit` is one Figma page-frame pixel at the current width (`100vw / 1920`, mobile `100vw / 390`, from `layout.frame-desktop` and `frame-mobile`), for decoration placed relative to the page edges (the homepage curves).

`motion.proximity` holds the proximity headline behaviour (radius, weight and width targets, scale, tracking, follow). `motion.clock` (minute-turn, hour-turn: `--clock-*`) and `motion.carousel.interval` drive the About clock and brands gallery. `motion.float` (distance, duration: `--float-*`) drives the slow drift of the About references images. `motion.graph` (start-delay, topic-nudge, topic-alpha, link-distance, charge, collide, gravity, alpha-decay) drives the About graph; `opacity.dimmed` its hover dimming.

Typography/Display XXL (added in Phase 5): `display-xxl/*` variables, 256/208 desktop, 72/56 mobile, Light.

## Excluded

- `Accent/accent-orange (Option B proposal)`: a proposal, left out until decided (`exclude` in code-tokens.json).
- Effect styles: Figma has none, so there are no shadow tokens yet.

## Values linked in Figma (2026-12-05)

Every unlinked design value on the Components page and in the page frames was linked to the nearest existing variable. Rule: round to the nearest value on the scale (ties round down), then use a semantic variable if one has that value in both modes, otherwise the `scale/*` primitive.

| Where | Was | Now |
|---|---|---|
| Button focus ring | stroke 2, radius 38 | `scale/2`, `scale/40` (ring sits 4px outside the button: `--focus-ring-offset`) |
| Secondary button border | 1px | `scale/1` (new primitive: rounding to 2 would double every border) |
| Button min width | 164 | `scale/160` |
| Button spinner (default size) | 20 | `scale/24`, same as the icon (small stays `scale/16`) |
| card-work image padding and gap | 40 | `scale/40` |
| card-work image radius | 24 | `radius/lg` |
| card-work text gap | 10 | `gap/sm` |
| Radii linked to `scale/*` (card-work outer radius and others) | `scale/32` etc. | the `radius/*` with the same value |
| Menu height limit | 50 | `scale/48` |
| Menu gap, cards container gap | 32 | `scale/32` |
| Menu name text | no text style | `Typography/Label`, color `Titles/titles-inverted` |
| My work title to grid gap | 79 | `scale/80` |
| My work grid gap (homepage) | 16 | `gap/md` |
| Footer contact links gap, menu containers | 10 | `gap/sm` |
| work-content-blocks-card max width | 600 | `scale/600` |
| Work-Hero metadata gap | 8 | `gap/sm` |
| Mobile-home section padding | 64 | `scale/64` |
| Eye artwork (white, iris, pupil) | #fff, #000 | `Button/Artwork/light`, `Button/Artwork/dark` |
| hero-scalable-icon circle and brackets (batch 3) | primitives neutral/000, neutral/1500 | `Button/Artwork/dark`, `Button/Artwork/light` |
| card-work height (batch 3) | 478 | `scale/480` |
| card-home-skills size (batch 3) | 278 x 320 | `scale/280` x `scale/320` |
| card suits in card-home-skills (batch 3) | 56, 10 from the corners | `scale/56`, moved to 8 (positions can't take variables) |
| Work-Hero desktop side padding (batch 4) | `scale/304` | `layout/grid-margin` |
| Work-Hero dots (batch 4) | 8 and 4, primitive neutral/000 | `scale/8`, `scale/4`, `Titles/titles-primary` |
| My work cards grid (batch 4) | gaps 16, height 477.67 | `gap/md`, hugs the 480 cards |
| My work mobile dots (batch 4) | primitive colors/primary/primary | `Surface/surface-secondary` |
| work-content-blocks columns 1 and 2 (batch 4) | height 372 | hug (same 372) |
| Card pupils | #1a00ff | `Surface/surface-secondary` (#0000ff) |
| Chevron icon | #1f1f1f | `Titles/titles-primary` |
| Homepage curves | white stroke | `Stroke/stroke-primary` |
| About pupils, About card copies, About content block frame | various | `Button/Artwork/dark`, `inset/*`, `gap/sm`, `radius/xs`, `Surface/surface-primary` |

### Left as is, on purpose

| What | Why |
|---|---|
| Disabled opacity 0.45 | Figma has no opacity variables; code token `--opacity-disabled`. |
| Illustration geometry (scalable badge arrow stroke 7, curve strokes 100 and 42) | Artwork, exported as SVG. Colors are linked. |
| hero-scalable-icon size 118 | Artwork; the hero sets the displayed size (Phase 3). |
| Component default widths (content block card 400, variant frames 1920 and 390) | Instances fill their containers; linking the main component's width overrides that (tried and reverted in batch 4). |
| About expressive headline (260px and 70.5px, line height 80%) and Mobile-about statement | No text style comes close. Handled in the About phase, probably as a new Display XXL style. |
| Loading label opacity 0 | A state, not a design value. |
| Component set frames (purple dashed border, radius 5, padding 20) | Figma's component set chrome, not part of any component. |
