'use client';

import { Children, type ReactNode, useEffect, useRef, useState } from 'react';
import { CarouselDots, useActiveSlide } from '@/components/CarouselDots';
import { motion } from '@/tokens/tokens';
import styles from './HomeSkills.module.css';

/**
 * The skill cards: a list that is a table of thrown cards on desktop and a swipe row on mobile.
 * Desktop (Figma annotation on the cards): they start stacked at the centre and are thrown out to
 * their places once the table scrolls into view (data-thrown; the movement is CSS, see the module).
 * Mobile: position dots follow the swipe.
 */
export function SkillsCards({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const active = useActiveSlide(track, items.length);
  const [thrown, setThrown] = useState(false);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setThrown(true);
        observer.disconnect();
      },
      { threshold: motion.reveal.amount },
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* focusable so keyboard users can scroll the mobile row with the arrow keys (the cards aren't links) */}
      <ul ref={track} className={styles.cards} aria-label={label} data-thrown={thrown || undefined} tabIndex={0}>
        {items.map((item, i) => (
          <li key={i} className={styles.slide}>
            <div className={styles.throw}>{item}</div>
          </li>
        ))}
      </ul>
      <CarouselDots className={styles.dots} tone="white" count={items.length} active={active} />
    </>
  );
}
