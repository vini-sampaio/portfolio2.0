'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { about } from '@/content/about';
import { motion } from '@/tokens/tokens';
import styles from './AboutHero.module.css';

const copy = about.hero.brands;

/**
 * Figma: the brands card in the About hero (307:5575), annotation: a gallery of real logos that
 * advances on its own and with the dots below. Auto-advance pauses while the card
 * is hovered or focused and is off under reduced motion.
 * Transition (review): the current logo slides out to the left inside the card window while the
 * next one slides in from the right; under reduced motion they swap at once. The dots are buttons (larger hit area than
 * the drawn dot); on mobile the card has no room for them (Figma) and only the logo shows.
 */
export function BrandsCard({ className }: { className?: string }) {
  const [{ index, prev }, setState] = useState({ index: 0, prev: -1 });
  const go = (next: number) => setState((st) => (next === st.index ? st : { index: next, prev: st.index }));
  const [paused, setPaused] = useState(false);
  const count = copy.items.length;

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setState((st) => ({ index: (st.index + 1) % count, prev: st.index })), motion.carousel.interval * 1000);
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
      <div className={styles.logos}>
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
