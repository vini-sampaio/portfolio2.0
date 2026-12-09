# Motion

**Feel:** fun and playful, always smooth. Springs, a touch of overshoot on interactions, staggered reveals, hover micro-interactions.

## Rules

1. Animate `transform` and `opacity` only. Aim for 60fps.
2. Every duration, easing, spring, stagger and behaviour value comes from tokens (`tokens/code-tokens.json` → `@/motion`). Nothing inline.
3. Per-frame effects run on Motion's shared frame loop (`useFrameLoop`), read layout first and write after, and stop when settled.
4. Reduced motion has a calm fallback (below).

## Tokens

| Kind | Tokens | Use |
|---|---|---|
| Duration | instant 100ms, fast 200, base 350, slow 600, slower 1000 | CSS `var(--duration-*)`, JS `motion.duration.*` (seconds) |
| Ease | standard, out, in, overshoot `cubic-bezier(0.34, 1.56, 0.64, 1)` | CSS `var(--ease-*)`, JS `motion.ease.*` |
| Spring | snappy (UI state), playful (hover and pops, visible overshoot), gentle (large moves, reveals), land (things thrown into place) | `transitions.*` from `@/motion` |
| Stagger | tight 0.04s, base 0.08s, loose 0.14s | `stagger('base')` variants |
| Scale | press 0.96, hover 1.04 | `--motion-scale-*`, `motion.scale.*`, `pop` preset |
| Reveal | distance 32px, appears when its top is 20% up the screen (amount 0.2, as a screen margin) | `reveal` variants with `inView` |
| Smooth scroll | Lenis lerp 0.12 | MotionProvider |

See and play them all on `/components#motion`.

## Patterns (`@/motion`)

```tsx
import { motion } from 'motion/react';
import { reveal, stagger, inView, pop } from '@/motion';

<motion.ul variants={stagger('base')} initial="hidden" whileInView="visible" viewport={inView}>
  <motion.li variants={reveal} />
</motion.ul>

<motion.a {...pop} />   // hover and press with a little overshoot
```

Cursor-following effects (eyes, proximity headline): `useFrameLoop` + `damp(current, target, factor, delta)` for frame-rate independent smoothing.

## Component micro-interactions

| Component | Interaction |
|---|---|
| Menu | Rides up with the page until stuck (transform). Compact: name fades and lifts out (`--duration-base`), eye pops from `motion.scale.popFrom` with the overshoot ease, the pill resizes with a Motion layout animation (`gentle` spring). |
| MenuButton | Hover fill fades in, press scales to `--motion-scale-press`. |
| About topics | Desktop: the section slides up over the hero (`StickyStage`); blocks scroll normally beside the sticky graph and the block crossing the middle of the screen becomes current (its hub grows with overshoot, its word turns blue). Mobile: pinned card, one screen of scroll per topic; topics slide inside the card one at a time (out `--duration-slow` `--ease-in`, then in `--duration-slow` `--ease-out`). |
| About graph | d3-force layout settles (`motion.graph`), stops when settled; hover dims the rest (`--duration-fast`); drag reheats it. Reduced motion: laid out at once. |
| About hero words | Every word of the statement ("10 years designing", "Global Brands", "2 cats supervising") uses the homepage headline proximity effect (`motion.proximity`, same controller). Reduced motion: as on the homepage. |
| About clock | Hands at the viewer's local time, turning at real speed (one turn per `--clock-second-turn` / `--clock-minute-turn` / `--clock-hour-turn`, all on the face's centre). Reduced motion: still. |
| Loading screen | First visit of a session: the percentage eases toward the real progress (`motion.loading.follow` per frame) and takes at least `min-duration` (1.2s) to reach 100; the eye follows the cursor; then `playPageTransition` covers the screen, removes it and reveals the site. Reduced motion: the count steps without easing, the transition fades. |
| Page transition | Internal link clicks: a black panel (`Background/background-tertiary`) slides up from the bottom and covers the screen (`motion.page-transition.cover` 600ms, `ease.cover`), the next page renders under it, then the panel keeps going up and off (`uncover` 1300ms, `ease.uncover`). Values from marimba.design (GSAP power3.out and power3.inOut). Back/forward, anchors on the same page, new tabs and external links: no transition. Reduced motion: the panel fades in and out (`fade` 200ms). |
| About references | The fixed images pop in one by one when the statement scrolls into view, then the eight scattered spots start; each shows a random image (not on screen elsewhere) for `motion.references.stay-min` to `stay-max` (max 8s, pop out included), pops it out (`popIn.exit`), waits `gap-min` to `gap-max`, then shows another, independently of the other spots, only while in view. Originally: the images pop in one by one when the statement scrolls into view (`popIn`: scale from 0 with `transitions.playful`, `stagger('slow')`). The eight scattered images then drift up and down by `--float-distance` over `--float-duration` (`--ease-in-out`, alternate), each at its own phase; the inline ones stay still (annotation). Reduced motion: fade only, no drift. |
| About brands gallery | Every `motion.carousel.interval` (2s) the current logo slides out and the next slides in inside the card window (`--duration-slow`, `--ease-out`): forward (auto-advance, a dot to the right) from the right, a dot to the left from the left. Paused on hover and focus. Reduced motion: no auto-advance, logos swap at once. |
| Work detail images | Every image but the first rises and fades in when scrolled into view: `reveal`, `inView`, once. Reduced motion: fade only. |
| Home My work cards | Appear one by one when the grid is reached: `reveal` (rise `--reveal-distance` and fade, `gentle` spring), `stagger('loose')`, once. Reduced motion: fade only. |
| Home skills card tilt | Under the mouse a card leans toward it (`motion.tilt.max` degrees, `perspective`), same size; `snappy` spring. Reduced motion: none. |
| Home skills cards | Thrown from a stack at the table centre to their places when the table scrolls into view: transform transition `--duration-slower` `--ease-out`, top card first, `--stagger-loose` apart, once. Reduced motion: in place. |
| ProximityText (home hero headline) | Letters near the pointer grow heavier and wider (`wght` to `motion.proximity.weightMax`, `wdth` to `widthMax`), scale to `scaleMax` and tighten by `tracking` em; linear falloff to `radius` em of the text size; `follow` smoothing per frame. One controller, reads then writes, stops when settled; releases on touch end and when the pointer leaves the window. Reduced motion: no easing. |
| HomeEye | Pupils follow the pointer (`motion.eye`, `damp`), irises shrink 30% after 1.5s idle (`--duration-slower`), grow back in `--duration-base`. |
| Copy email | Label and icon swap to Copied and a check for `--duration-hold`. |
| HeroScalableIcon | On hover each bracket turns a quarter about its own pivot (`--duration-slow`, `--ease-overshoot`) and lands on the Figma hover state. Reduced motion: jumps. |
| CardWork | Desktop hover or keyboard focus: the image lifts by the content height and settles on Figma's crop (`--duration-base`, `--ease-out`); the white surface and content fade in (`--duration-fast`); title, description and button rise `--reveal-distance` with overshoot (`--duration-slow`), the button `--stagger-base` later. Reduced motion: fades only. |
| MyWork (mobile) | Swipe between cards (scroll snap, smooth only without reduced motion). The active dot stretches into a pill with a Motion layout animation (`snappy` spring, transform). |
| Button | Hover fill fades in (`--duration-fast`). Press scales to `--motion-scale-press` and returns with `--ease-overshoot`. Trailing icon nudges `--gap-xs` forward on hover with overshoot. Loading spinner rotates once per `--duration-slower`. |

## Programmatic scrolling

Lenis drives scrolling, so `window.scrollTo` is overridden by Lenis. Use `useLenis()` from `lenis/react` and `lenis.scrollTo(target)`. Anchor links (`/#work`) are handled by Lenis (`anchors: true`).

## Reduced motion

- `MotionConfig reducedMotion="user"`: Motion keeps opacity and drops transform and layout animation.
- Lenis is not mounted.
- CSS transitions on transform go inside `@media (--motion-ok)`.
- Cursor effects snap instead of easing.

## Exceptions to "transform and opacity only"

| Where | What animates | Why it's OK |
|---|---|---|
| Hero headline proximity effect | font weight, width (`wght`, `wdth`), letter spacing | It is the effect. Reads and writes are batched once per frame, and the loop stops when settled. Lines are laid out so a growing line overflows evenly and never re-centres the others. |

The Menu resize uses a transform-based layout animation, not width.

## Behaviour decisions (from annotations, values from Figma)

- Eye idle: after 1.5s without pointer movement the iris shrinks 30% (scales to 0.7) and the pupils recentre. Tokens in `motion.eye`.
- Annotation distances are scaled to the Figma sizes (e.g. proximity radius relative to font size).

## 3D (later)

`<SceneSlot scene poster />` (`src/three/`): loaded with `next/dynamic` without SSR, mounted only near the viewport, `frameloop="demand"` when idle, a static poster under reduced motion or without WebGL. Any section can host one without restructuring. If several sections get 3D, switch to one shared canvas with drei `View` behind the same API. React Three Fiber and drei are installed with the first scene.
