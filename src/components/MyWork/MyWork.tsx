'use client';

import { Children, type ReactNode, useId, useRef } from 'react';
import { breakpoints } from '@/tokens/tokens';
import { CarouselDots, useActiveSlide } from '../CarouselDots';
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
  const items = Children.toArray(children);
  const active = useActiveSlide(track, items.length);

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
        <CarouselDots className={styles.dots} count={items.length} active={active} />
      </div>
    </section>
  );
}
