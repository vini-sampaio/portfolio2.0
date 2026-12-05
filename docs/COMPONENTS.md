# Components

Every component from the Figma **Components** page. Each one ships with a demo on `/components` (definition of done in CLAUDE.md).

Status: `todo` · `building` · `review` (waiting for your review) · `done`

| Component (code) | Figma name | Node | Variant properties | Status |
|---|---|---|---|---|
| Icon | Icon / chevron-right | 199:1319 | name (Material Symbols) | done |
| Button | Button | 111:607 | variant, surface, state, icon, size, label | review |
| MenuButton | _button-menu | 190:7865 | state (CSS) | review |
| Menu, MenuBar | Menu | 190:7729 | state (default, compact), device | review |
| Footer | Footer | 202:9685 | device | review |
| CardSuit (in CardHomeSkills/) | _card-suit | 208:2124 | suit | review |
| HomeEye | _home_eye | 52:208 | none (animated) | review |
| HeroScalableIcon | hero-scalable-icon | 126:3174 | state (CSS) | review |
| CardHomeSkills | card-home-skills | 126:5064 | device (identical), image-slot | review |
| CardWork | card-work | 122:1728 | state (CSS), device | review |
| WorkHero | Work-Hero | 126:4149 | device | todo |
| WorkIntroSection | work-intro-section | 126:4129 | device | todo |
| WorkContentBlocks | work-content-blocks | 126:3344 | columns, device | todo |
| WorkContentBlocksCard | _work-content-blocks-card | 126:3748 | device, eyebrow | todo |
| MyWork | My work | 208:2195 | device | todo |

## Props mapping

- `device` variants are breakpoints, never props.
- `state` hover, pressed and focus are CSS states. `disabled` and `loading` are props.
- Mobile `card-work` uses the `hover` variant: on mobile the card always shows its hover content.

## Icon

- `<Icon name="chevron_right" label?="…" />`. Decorative (aria-hidden) unless `label` is set.
- Material Symbols Outlined, weight 300, grade -25, optical size 24, fill 0, size `--icon-size` (24px). Downloaded as SVG by `npm run icons`.
- Color follows `currentColor`.

## Button

```tsx
<Button label={copy.cta} />                                     // primary, on white, no icon
<Button variant="secondary" surface="blue" icon="trailing" label={copy.more} href="/about" />
<Button icon="only" iconName="chevron_right" label={copy.next} /> // label becomes the accessible name
<Button loading label={copy.send} />                             // spinner, keeps width, aria-busy
```

| Prop | Values | Figma |
|---|---|---|
| `variant` | primary, secondary, tertiary | variant |
| `surface` | white, blue, black: the background it sits on | surface |
| `size` | default (56px), small (40px) | size |
| `icon` | none, trailing, only | icon |
| `iconName` | any Material Symbol, default chevron_right | Icon instance |
| `label` | from content | label |
| `loading`, `disabled` | boolean | state=loading, state=disabled |
| `href` | renders a link (next/link inside the site, new tab for http) | |
| `presentational` | a span with the button's look, `aria-hidden`, for a button drawn inside a larger link (CardWork) | |

- Hover, pressed and focus are CSS states. The style guide forces them with `data-force-state`.
- Secondary has a real 1px border that counts in the width, as in Figma (198px vs 196px).
- Spinner = icon size (24 default, 16 small), a 3/4 ring as in Figma.
- Motion: hover fill fades in (opacity), press shrinks to `--motion-scale-press` and springs back with the overshoot ease, the trailing icon nudges forward by `--gap-xs`. Reduced motion: no nudge and no press scale.
- Compared with Figma: 69 variants via `npm run figma:compare-set -- tests/figma-refs/button.json`, all sizes match.

## HomeEye

`<HomeEye className />`, sized by CSS (width or height; the viewBox keeps the Figma proportions). Always decorative (`aria-hidden`).

- Geometry exported from Figma 52:208 (mask, white, pupil, iris); colors are `--button-artwork-light/dark`.
- One controller (`eyeController.ts`) drives every eye on the page: one pointer listener, one frame loop, reads all rects then writes all transforms, stops when settled.
- Behaviour from the annotation, values in `motion.eye` tokens: each pupil aims from its own eye (they cross), elliptical travel (19% of the width, 18% of the height), full travel at 1.4 eye-widths, smoothing 0.18 per frame. After 1.5s still the iris shrinks 30% and the pupils recentre (0.06 per frame); `data-eye-idle` on `<html>`.
- Reduced motion: snaps, no iris transition.

## Menu, MenuBar, MenuButton

- `<Menu />` lives in the root layout: fixed, centred, rides up with the page from `--menu-start` until it sticks (32px desktop, 16px mobile, from the Figma page frames), then turns compact. Back at the top it returns to default. Movement is a transform.
- A page sets where the menu starts with `--menu-start` on `body` (the home hero does this in Phase 3). Pages without a hero under the menu put `<MenuSpacer />` at the top (`--menu-clearance`).
- `<MenuBar state="default" | "compact" items? />` is the visible pill, used by Menu and the style guide. Compact swaps the name for the eye (eye pops in with overshoot, name slides out) and the pill shrinks with a Motion layout animation. The 2px stroke is a box-shadow and the radius is set through Motion so both are scale-corrected.
- `<MenuButton href label current />`: hover fills black, focus ring white 1px outside, press shrinks.
- The live menu hides Lab until the page exists (`enabled` in `src/content/site.ts`); the demo shows every item to match Figma.
- Compared with Figma: default 480x48 exact; compact 272 vs 274 (text metrics, 2px tolerance).

## Footer

`<Footer />` in the root layout. Copy from `site.contact`.

- Email is a `mailto:` link that wraps before the @ on mobile.
- `CopyEmailButton`: copies, shows "Copied" with a check for `--duration-hold`, announces it in a status region.
- Links are tertiary Buttons on black (FPO URLs in content).
- "Say hi!" carries `data-contrast-exception`: blue on black is an accepted exception (DECISIONS.md), excluded from axe only for that element.
- Compared with Figma: desktop 1920x560 exact, mobile matches.

## CardSuit

`<CardSuit suit="hearts" className />`: `hearts`, `spades`, `diamonds`, `clubs`. Size it with CSS (width). Always decorative.

- Outlines exported from Figma (`suits.ts`), fill `Background/background-secondary`.
- Lives in `CardHomeSkills/` (internal `_card-suit`); exported for reuse.
- Compared with Figma: 4 suits, 160x160, exact (`tests/figma-refs/card-suit.json`).

## HeroScalableIcon

`<HeroScalableIcon className />`, sized by CSS. Decorative.

- Circle and brackets exported from Figma; colors `Button/Artwork/dark` and `light`.
- Hover (CSS): each bracket turns a quarter counterclockwise about a pivot solved from the two Figma states, with overshoot. `data-force-state="hover"` for the style guide. No hover on touch.
- Compared with Figma: default and hover match (shown at 120, Figma 118; see DECISIONS).

## CardHomeSkills

```tsx
<CardHomeSkills label={skill.label} suit={skill.suit} />          // empty slot: default artwork
<CardHomeSkills label={skill.label} suit={skill.suit}>{art}</CardHomeSkills>
```

- 280x320, `Surface/surface-tertiary`, `radius/md`, label Body L in `Body/body-inverted`, suits 56px at 8px from the top left and (upside down) bottom right corners.
- `children` is the Figma image-slot; empty shows the slot's default artwork.
- Fixed size (`flex: none`): the page positions and rotates the cards. The scroll "throw" animation from the annotation belongs to the homepage section (Phase 3).
- Compared with Figma: 280x320 exact (`tests/figma-refs/card-home-skills.json`).

## CardWork

```tsx
<CardWork href="/work/lix" title={c.title} description={c.summary} image={assets.workDetail.lix.cover} cta={copy.cta} sizes="(width < 1024px) 100vw, 66vw" />
```

| Prop | Notes |
|---|---|
| `href`, `title`, `description`, `cta` | from content; the title names the link, the description describes it |
| `image` | static import from `assets/index.ts`; decorative (`alt=""`) |
| `sizes` | pass the real column width from the grid (default `(width < 1024px) 100vw, 50vw`) |
| `headingLevel` | `h3` (default) or `h2` |

- Desktop (Figma state=default): the image covers the card, 480px tall. Hover or keyboard focus (state=hover): the image lifts to uncover title, description and an icon-only small secondary button. Transform only; the card measures its content height and the zoom that reproduces Figma's re-crop.
- Mobile (Figma has only state=hover): always open, image `scale/200` tall with `radius/md`, full-width small secondary button with the label. Touch devices at desktop width are also always open.
- One empty link covers the card (focus ring on the card shape). The buttons are `presentational`.
- Compared with Figma: default and hover 800x480 vs 799x480 (the demo column is `scale/800`); mobile 342x472 vs the Mobile-home card, image crop identical.
