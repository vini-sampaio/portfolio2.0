import type { Transition, Variants } from 'motion/react';
import { motion as m } from './tokens';

/** Springs and tweens built from tokens. Use these in components instead of inline transitions. */
export const transitions = {
  snappy: m.spring.snappy,
  playful: m.spring.playful,
  gentle: m.spring.gentle,
  land: m.spring.land,
  fade: { duration: m.duration.base, ease: m.ease.standard },
  fadeOut: { duration: m.duration.fast, ease: m.ease.in },
} satisfies Record<string, Transition>;

/** Scroll reveal: rise and fade in. Under reduced motion MotionConfig drops the movement and keeps the fade. */
export const reveal: Variants = {
  hidden: { opacity: 0, y: m.reveal.distance },
  visible: { opacity: 1, y: 0, transition: transitions.gentle },
};

/** Pop in: grow from nothing with a playful overshoot. Under reduced motion only the fade stays. */
export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: transitions.playful },
  exit: { opacity: 0, scale: 0, transition: transitions.fadeOut },
};

/** Parent for staggered children. */
export const stagger = (gap: keyof typeof m.stagger = 'base'): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: m.stagger[gap] } },
});

/**
 * Default whileInView options for reveals: an element appears once its top has come
 * reveal.amount of the way up the screen. Measured against the screen, not the element, so
 * images taller than the screen still appear (a share of the element could never be in view).
 */
export const inView = { once: true, amount: 'some', margin: `0px 0px -${m.reveal.amount * 100}% 0px` } as const;

/** Hover and press micro-interaction with a touch of overshoot. */
export const pop = {
  whileHover: { scale: m.scale.hover },
  whileTap: { scale: m.scale.press },
  transition: transitions.playful,
} as const;
