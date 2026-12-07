'use client';

import Image from 'next/image';
import { type CSSProperties, useEffect, useState } from 'react';
import { about } from '@/content/about';
import { motion } from '@/tokens/tokens';
import styles from './AboutHero.module.css';

const copy = about.hero.brands;

/**
 * Figma: the brands card in the About hero (307:5575), annotation: a gallery of real logos that
 * advances on its own and with the dots below. Auto-advance pauses while the card
 * is hovered or focused and is off under reduced motion.
 * Transition (review): the current logo slides out and the next slides in inside the card window:
 * forward (auto-advance, a dot to the right) from the right, a dot to the left from the left. Under
 * reduced motion they swap at once. The dots are buttons (larger hit area than
 * the drawn dot); on mobile the card has no room for them (Figma) and only the logo shows.
 */
export function BrandsCard({ className }: { className?: string }) {
  const [{ index, prev }, setState] = useState({ index: 0, prev: -1 });
  // 1: the next logo comes in from the right (forward, auto-advance); -1: from the left (a dot to the left)
  const [dir, setDir] = useState(1);
  /**
   * Two steps: first park the waiting logos on the side the next one enters from (and drop the one
   * that left last time, so it doesn't cross the card), then slide on the next frame.
   */
  const slide = (next: (current: number) => number, direction: 1 | -1) => {
    setDir(direction);
    setState((st) => ({ index: st.index, prev: -1 }));
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        setState((st) => {
          const n = next(st.index);
          return n === st.index ? st : { index: n, prev: st.index };
        }),
      ),
    );
  };
  const go = (target: number) => {
    if (target !== index) slide(() => target, target > index ? 1 : -1);
  };
  const [paused, setPaused] = useState(false);
  const count = copy.items.length;

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => slide((i) => (i + 1) % count, 1), motion.carousel.interval * 1000);
    return () => clearInterval(timer);
  }, [paused, count]);

  return (
    <div
      className={className ? `${styles.brands} ${className}` : styles.brands}
      role="group"
      aria-roledescription="carousel"
      aria-label={copy.label}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.logos} style={{ '--_dir': dir } as CSSProperties}>
        {copy.items.map((brand, i) => (
          <Image key={i} src={brand.logo} alt={i === index ? brand.name : ''} aria-hidden={i !== index || undefined} className={styles.logo} data-active={i === index || undefined} data-leaving={i === prev || undefined} sizes="245px" />
        ))}
      </div>
      <div className={styles.brandDots}>
        {copy.items.map((_, i) => (
          <button
            key={i}
            type="button"
            className={styles.brandDot}
            data-active={i === index || undefined}
            aria-label={copy.dotLabel.replace('{n}', String(i + 1)).replace('{total}', String(count))}
            aria-current={i === index || undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
