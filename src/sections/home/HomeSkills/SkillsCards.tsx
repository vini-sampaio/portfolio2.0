'use client';

import { Children, type ReactNode, useEffect, useRef, useState } from 'react';
import { CarouselDots, useActiveSlide } from '@/components/CarouselDots';
import { loadedEvent } from '@/components/Loading/Loading';
import { motion } from '@/tokens/tokens';
import styles from './HomeSkills.module.css';
import { TiltCard } from './TiltCard';

/**
 * The skill cards: a list that is a table of thrown cards on desktop and a swipe row on mobile.
 * Desktop (Figma annotation on the cards): they start stacked at the centre and are thrown out to
 * their places once the table scrolls into view (data-thrown; the movement is CSS, see the module).
 * So the throw plays on every load, the home always opens at the top (no scroll restored on reload
 * or Back, unless the URL has a #section; see homeScroll.ts), and the cards wait for the loading screen.
 * Mobile: a swipe row with position dots under it; each dot is a button that brings its card into view.
 */
export function SkillsCards({ label, dotLabels, dotsLabel, children }: { label: string; dotLabels: string[]; dotsLabel: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const [thrown, setThrown] = useState(false);
  const active = useActiveSlide(track, items.length);

  // in-app visits (Back from a case study, the menu) also open at the top; a reload already does
  // (homeScrollScript). Skipped while the loading screen is up: the page is at the top anyway.
  useEffect(() => {
    if (window.location.hash) return;
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    if (window.scrollY > 0 && document.documentElement.hasAttribute('data-loaded')) window.scrollTo(0, 0);
    return () => {
      history.scrollRestoration = previous;
    };
  }, []);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const html = document.documentElement;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setThrown(true);
        observer.disconnect();
      },
      { threshold: motion.reveal.amount },
    );
    // two frames later, once the page has settled at the top (Back can land scrolled for a moment)
    let frame = 0;
    const watch = () => {
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => observer.observe(list));
      });
    };
    // behind the loading screen the throw would play unseen: wait for it to go
    if (html.hasAttribute('data-loaded')) watch();
    else window.addEventListener(loadedEvent, watch, { once: true });
    return () => {
      window.removeEventListener(loadedEvent, watch);
      cancelAnimationFrame(frame);
      observer.disconnect();
      // Next keeps the page alive when you leave (cacheComponents) and re-runs this on Back: restack
      setThrown(false);
    };
  }, []);

  const select = (index: number) => {
    const slide = track.current?.children[index] as HTMLElement | undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    slide?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'nearest', inline: 'start' });
  };

  return (
    <>
      {/* focusable so keyboard users can scroll the mobile row with the arrow keys (the cards aren't links) */}
      <ul ref={track} className={styles.cards} aria-label={label} data-thrown={thrown || undefined} tabIndex={0}>
        {items.map((item, i) => (
          <li key={i} className={styles.slide}>
            <div className={styles.throw}>
              <TiltCard>{item}</TiltCard>
            </div>
          </li>
        ))}
      </ul>
      <CarouselDots className={styles.dots} count={items.length} active={active} tone="white" onSelect={select} labels={dotLabels} label={dotsLabel} />
    </>
  );
}
