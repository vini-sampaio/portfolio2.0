'use client';

import { motion } from 'motion/react';
import { Children, type ReactNode } from 'react';
import { inView, reveal, stagger } from '@/motion/presets';
import styles from './HomeWork.module.css';

/**
 * The project grid. Figma annotation: once the section is reached the cards appear one by one
 * (rise and fade, --stagger-loose apart, once). Reduced motion keeps the fade only.
 */
export function WorkGrid({ label, children }: { label: string; children: ReactNode }) {
  return (
    <motion.ul className={styles.grid} aria-label={label} variants={stagger('loose')} initial="hidden" whileInView="visible" viewport={inView}>
      {Children.toArray(children).map((child, i) => (
        <motion.li key={i} className={styles.item} variants={reveal}>
          {child}
        </motion.li>
      ))}
    </motion.ul>
  );
}
