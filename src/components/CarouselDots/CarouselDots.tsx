'use client';

import { motion } from 'motion/react';
import { transitions } from '@/motion/presets';
import { px } from '@/tokens/lookup';
import styles from './CarouselDots.module.css';

type CarouselDotsProps = {
  count: number;
  active: number;
  tone?: 'blue' | 'white';
  className?: string;
  /** Makes the dots buttons that go to their slide. Without it they are decorative. */
  onSelect?: (index: number) => void;
  /** With onSelect: each button's accessible name (the slide it shows), and the group's name. */
  labels?: string[];
  label?: string;
};

/**
 * Position dots under a swipe row (Figma "navigation" in My work and the home skills).
 * Decorative by default: people swipe or tab through the slides. With onSelect each dot is a button
 * named by its slide, aria-current on the active one, with a 24px target (the dot stays 8px).
 * The active dot stretches into a pill; Motion animates the change as a transform.
 */
export function CarouselDots({ count, active, tone = 'blue', className, onSelect, labels, label }: CarouselDotsProps) {
  const classes = className ? `${styles.dots} ${className}` : styles.dots;
  const dot = (i: number) => (
    <motion.span
      key={i}
      layout
      className={styles.dot}
      data-active={i === active || undefined}
      style={{ borderRadius: px('radius/lg') }}
      transition={transitions.snappy}
    />
  );
  if (!onSelect) {
    return (
      <div className={classes} data-tone={tone} aria-hidden="true" data-dots>
        {Array.from({ length: count }, (_, i) => dot(i))}
      </div>
    );
  }
  return (
    <div className={classes} data-tone={tone} data-interactive="" role="group" aria-label={label} data-dots>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          className={styles.button}
          aria-label={labels?.[i]}
          aria-current={i === active || undefined}
          onClick={() => onSelect(i)}
        >
          {dot(i)}
        </button>
      ))}
    </div>
  );
}
