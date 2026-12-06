'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import styles from './StickyStage.module.css';

/**
 * Holds still once its end has scrolled past, so the next section slides up over it (homepage:
 * hero and skills under My work; About: hero under the topics). The next section needs its own
 * background and a higher z-index (--z-index-raised).
 * It sticks when its bottom reaches the bottom of the screen: top = screen height - its own height,
 * measured here (--_stage-h). Until measured it scrolls normally.
 */
export function StickyStage({ children, className }: { children: ReactNode; className?: string }) {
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
    <div ref={ref} className={className ? `${styles.stage} ${className}` : styles.stage}>
      {children}
    </div>
  );
}
