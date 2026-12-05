'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';
import { transitions } from '@/motion/presets';
import { motion as m } from '@/tokens/tokens';
import styles from './HomeSkills.module.css';

/**
 * Tilts a card toward the pointer (mouse only): up to motion.tilt.max degrees on each axis, no
 * change in size. Follows with the snappy spring. Transform only; MotionConfig drops it under
 * reduced motion.
 */
export function TiltCard({ children }: { children: ReactNode }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, transitions.snappy);
  const rotateY = useSpring(ry, transitions.snappy);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width - 0.5;
    const py = (e.clientY - box.top) / box.height - 0.5;
    ry.set(px * 2 * m.tilt.max);
    rx.set(-py * 2 * m.tilt.max);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      className={styles.tilt}
      style={{ rotateX, rotateY, transformPerspective: m.tilt.perspective }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}
