'use client';

import { motion } from 'motion/react';
import { transitions } from '@/motion/presets';
import { px } from '@/tokens/lookup';
import styles from './CarouselDots.module.css';

/**
 * Position dots under a swipe row (Figma "navigation" in My work and the home skills).
 * Decorative: 8px is below the touch target size, so people swipe or tab through the slides.
 * The active dot stretches into a pill; Motion animates the change as a transform.
 */
export function CarouselDots({ count, active, tone = 'blue', className }: { count: number; active: number; tone?: 'blue' | 'white'; className?: string }) {
  return (
    <div className={className ? `${styles.dots} ${className}` : styles.dots} data-tone={tone} aria-hidden="true" data-dots>
      {Array.from({ length: count }, (_, i) => (
        <motion.span
          key={i}
          layout
          className={styles.dot}
          data-active={i === active || undefined}
          style={{ borderRadius: px('radius/lg') }}
          transition={transitions.snappy}
        />
      ))}
    </div>
  );
}
