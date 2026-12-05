'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';
import { transitions } from '@/motion/presets';
import { motion as m } from '@/tokens/tokens';
import styles from './HomeSkills.module.css';

/**
 * Tilts a card toward the pointer (mouse only): up to motion.tilt.max degrees on each axis, with
 * a small lift (scale.hover). Follows with the snappy spring and settles back with the playful
 * one. Transform only; MotionConfig drops it under reduced motion.
 */
export function TiltCard({ children }: { children: ReactNode }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const lift = useMotionValue(1);
  const rotateX = useSpring(rx, transitions.snappy);
  const rotateY = useSpring(ry, transitions.snappy);
  const scale = useSpring(lift, transitions.playful);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width - 0.5;
    const py = (e.clientY - box.top) / box.height - 0.5;
    ry.set(px * 2 * m.tilt.max);
    rx.set(-py * 2 * m.tilt.max);
    lift.set(m.scale.hover);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    lift.set(1);
  };

  return (
    <motion.div
      className={styles.tilt}
      style={{ rotateX, rotateY, scale, transformPerspective: m.tilt.perspective }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}
