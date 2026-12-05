'use client';

import { motion } from 'motion/react';
import { Children, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { transitions } from '@/motion/presets';
import { breakpoints } from '@/tokens/tokens';
import { px } from '@/tokens/lookup';
import styles from './MyWork.module.css';

/** next/image sizes for a CardWork inside MyWork: one column on mobile, a third of the content column on desktop. */
export const myWorkCardSizes = `(width < ${breakpoints.desktop}px) 100vw, 30vw`;

export type MyWorkProps = {
  title: string;
  /** CardWork elements, one per project (pass sizes={myWorkCardSizes}). */
  children: ReactNode;
  className?: string;
};

/**
 * Figma: My work (208:2195), the "Other Projects" section of a case study.
 * Desktop: a grid of three cards. Mobile: a swipeable row (scroll snap), one card per view, with
 * position dots. The dots are decorative (swipe or tab through the card links); the list itself is
 * announced with its title and item count.
 */
export function MyWork({ title, children, className }: MyWorkProps) {
  const titleId = useId();
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const items = Children.toArray(children);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root: list, threshold: 0.6 },
    );
    for (const slide of list.children) observer.observe(slide);
    return () => observer.disconnect();
  }, [items.length]);

  return (
    <section className={className ? `${styles.section} ${className}` : styles.section} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <div className={styles.cards}>
        <ul ref={track} className={styles.track} aria-labelledby={titleId}>
          {items.map((item, i) => (
            <li key={i} className={styles.slide} data-index={i}>
              {item}
            </li>
          ))}
        </ul>
        <div className={styles.dots} aria-hidden="true" data-dots>
          {items.map((_, i) => (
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
      </div>
    </section>
  );
}
