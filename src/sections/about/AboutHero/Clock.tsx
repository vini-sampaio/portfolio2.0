'use client';

import { useEffect, useRef } from 'react';
import { ClockFace, clockHands } from './artwork';
import styles from './AboutHero.module.css';

/**
 * Figma clock-minimal (310:5636), annotation: time passing as a real clock. The hands show the
 * viewer's local time and turn at real speed (CSS animation, one turn per --clock-second-turn,
 * --clock-minute-turn and --clock-hour-turn; all three share the face's centre as pivot), started at the current time with a negative delay. Before hydration they
 * stay as drawn; under reduced motion they show the time without moving.
 */
export function Clock({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const now = new Date();
    const intoHour = now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
    const intoHalfDay = (now.getHours() % 12) * 3600 + intoHour;
    el.style.setProperty('--_second-delay', `${-(intoHour % 60)}s`);
    el.style.setProperty('--_minute-delay', `${-intoHour}s`);
    el.style.setProperty('--_hour-delay', `${-intoHalfDay}s`);
    el.dataset.running = '';
  }, []);
  return (
    <svg ref={ref} className={className} viewBox="0 0 230 230" aria-hidden="true" focusable="false">
      <ClockFace />
      <path className={`${styles.light} ${styles.hourHand}`} d={clockHands.hour.d} transformOrigin={clockHands.pivot} />
      <path className={`${styles.light} ${styles.minuteHand}`} d={clockHands.minute.d} transformOrigin={clockHands.pivot} />
      <path className={`${styles.light} ${styles.secondHand}`} d={clockHands.second.d} transformOrigin={clockHands.pivot} />
    </svg>
  );
}
