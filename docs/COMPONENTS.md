# Components

Every component from the Figma **Components** page. Each one ships with a demo on `/components` (definition of done in CLAUDE.md).

Status: `todo` · `building` · `review` (waiting for your review) · `done`

| Component (code) | Figma name | Node | Variant properties | Status |
|---|---|---|---|---|
| Icon | Icon / chevron-right | 199:1319 | name (Material Symbols) | done |
| Button | Button | 111:607 | variant, surface, state, icon, size, label | review |
| ButtonMenu | _button-menu | 190:7865 | state | todo |
| Menu | Menu | 190:7729 | state (default, compact), device | todo |
| Footer | Footer | 202:9685 | device | todo |
| CardSuit | _card-suit | 208:2124 | suit | todo |
| HomeEye | _home_eye | 52:208 | none (animated) | todo |
| HeroScalableIcon | hero-scalable-icon | 126:3174 | state | todo |
| CardHomeSkills | card-home-skills | 126:5064 | device, image-slot | todo |
| CardWork | card-work | 122:1728 | state, device | todo |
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

- Hover, pressed and focus are CSS states. The style guide forces them with `data-force-state`.
- Secondary has a real 1px border that counts in the width, as in Figma (198px vs 196px).
- Spinner = icon size (24 default, 16 small), a 3/4 ring as in Figma.
- Motion: hover fill fades in (opacity), press shrinks to `--motion-scale-press` and springs back with the overshoot ease, the trailing icon nudges forward by `--gap-xs`. Reduced motion: no nudge and no press scale.
- Compared with Figma: 69 variants via `npm run figma:compare-set -- tests/figma-refs/button.json`, all sizes match.
