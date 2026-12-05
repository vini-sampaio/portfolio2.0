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
| Reveal | distance 32px, amount 0.2 | `reveal` variants with `inView` |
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
| Button | Hover fill fades in (`--duration-fast`). Press scales to `--motion-scale-press` and returns with `--ease-overshoot`. Trailing icon nudges `--gap-xs` forward on hover with overshoot. Loading spinner rotates once per `--duration-slower`. |

## Reduced motion

- `MotionConfig reducedMotion="user"`: Motion keeps opacity and drops transform and layout animation.
- Lenis is not mounted.
- CSS transitions on transform go inside `@media (--motion-ok)`.
- Cursor effects snap instead of easing.

## Exceptions to "transform and opacity only"

| Where | What animates | Why it's OK |
|---|---|---|
| Hero headline proximity effect | font weight, width (`wght`, `wdth`), letter spacing | It is the effect. Reads and writes are batched once per frame, and the loop stops when settled. |

The Menu resize uses a transform-based layout animation, not width.

## Behaviour decisions (from annotations, values from Figma)

- Eye idle: after 1.5s without pointer movement the iris shrinks 30% (scales to 0.7) and the pupils recentre. Tokens added in Phase 2.
- Annotation distances are scaled to the Figma sizes (e.g. proximity radius relative to font size).

## 3D (later)

`<SceneSlot scene poster />` (`src/three/`): loaded with `next/dynamic` without SSR, mounted only near the viewport, `frameloop="demand"` when idle, a static poster under reduced motion or without WebGL. Any section can host one without restructuring. If several sections get 3D, switch to one shared canvas with drei `View` behind the same API. React Three Fiber and drei are installed with the first scene.
