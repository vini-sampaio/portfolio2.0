'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import styles from './HomeStage.module.css';

/**
 * The blue stage under the hero and the skills section: Figma's page background with the signature
 * curves behind the content. Once its end (the About button) has scrolled past, it holds still and
 * the next section (My work) slides up over it.
 * It sticks when its bottom reaches the bottom of the screen: top = screen height - its own height,
 * measured here (--_stage-h). Until measured it scrolls normally.
 */
export function HomeStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      el.style.setProperty('--_stage-h', `${el.offsetHeight}px`);
      el.dataset.measured = '';
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={styles.stage}>
      {children}
    </div>
  );
}
