'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { about } from '@/content/about';
import { motion } from '@/tokens/tokens';
import styles from './AboutHero.module.css';

const copy = about.hero.brands;

/**
 * Figma: the brands card in the About hero (307:5575), annotation: a gallery of real logos that
 * advances on its own and with the dots below. Logos crossfade. Auto-advance pauses while the card
 * is hovered or focused and is off under reduced motion. The dots are buttons (larger hit area than
 * the drawn dot); on mobile the card has no room for them (Figma) and only the logo shows.
 */
export function BrandsCard({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = copy.items.length;

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), motion.carousel.interval * 1000);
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
          <Image key={i} src={brand.logo} alt={i === index ? brand.name : ''} aria-hidden={i !== index || undefined} className={styles.logo} data-active={i === index || undefined} sizes="245px" />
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
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
