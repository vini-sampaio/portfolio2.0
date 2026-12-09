'use client';

import { useSyncExternalStore } from 'react';

const reducedMotion = '(prefers-reduced-motion: reduce)';
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
/** null on the server: the choice is only known in the browser. */
const getReduce = () => window.matchMedia(reducedMotion).matches;
const getServerReduce = () => null;
import styles from './WorkVideo.module.css';

/**
 * A Vimeo video in the work image frame: inset by the grid gutter, radius/xl, at the video's own
 * proportions. The player loads after hydration (the reduced motion choice is only known in the
 * browser), in a frame that already holds its size. Plays muted on a loop with Vimeo's controls (so it can be paused); with reduced
 * motion it waits for the viewer to press play. dnt: no Vimeo tracking cookies.
 */
export function WorkVideo({ vimeoId, title, ratio, spaceAbove }: { vimeoId: string; title: string; ratio: string; spaceAbove?: 'xl' }) {
  const reduce = useSyncExternalStore(subscribe, getReduce, getServerReduce);
  const params = reduce ? 'dnt=1' : 'autoplay=1&muted=1&loop=1&autopause=0&dnt=1';
  const src = reduce === null ? undefined : `https://player.vimeo.com/video/${vimeoId}?${params}`;
  return (
    <figure className={spaceAbove ? `${styles.frame} ${styles.spaceAboveXl}` : styles.frame}>
      <iframe
        className={styles.video}
        style={{ aspectRatio: ratio }}
        src={src}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </figure>
  );
}
