'use client';

import { useLenis } from 'lenis/react';
import { Children, type ReactNode, useEffect, useRef, useState } from 'react';
import { loadedEvent } from '@/components/Loading/Loading';
import { motion } from '@/tokens/tokens';
import styles from './HomeSkills.module.css';
import { TiltCard } from './TiltCard';

/**
 * The skill cards: a list that is a table of thrown cards on desktop and a swipe row on mobile.
 * Desktop (Figma annotation on the cards): they start stacked at the centre and are thrown out to
 * their places once the table scrolls into view (data-thrown; the movement is CSS, see the module).
 * So the throw plays on every load, the home always opens at the top (no scroll restored on reload
 * or Back, unless the URL has a #section), and the cards wait for the loading screen to go.
 * Mobile: a swipe row.
 */
export function SkillsCards({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const [thrown, setThrown] = useState(false);
  const lenis = useLenis();

  // start every home load from the top, so the cards are stacked and the throw is seen
  useEffect(() => {
    if (window.location.hash) return;
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
    return () => {
      history.scrollRestoration = previous;
    };
  }, [lenis]);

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
    const watch = () => observer.observe(list);
    // behind the loading screen the throw would play unseen: wait for it to go
    if (html.hasAttribute('data-loaded')) watch();
    else window.addEventListener(loadedEvent, watch, { once: true });
    return () => {
      window.removeEventListener(loadedEvent, watch);
      observer.disconnect();
    };
  }, []);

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
    </>
  );
}
