'use client';

import { useEffect, useId, useRef } from 'react';
import { registerEye } from './eyeController';
import styles from './HomeEye.module.css';

/**
 * Figma: _home_eye (52:208). The eye artwork from Figma, inline so the pupil can follow the
 * cursor and the iris can shrink when idle. Decorative: always aria-hidden.
 * Size it with CSS (width or height); the viewBox keeps the Figma proportions.
 */
export function HomeEye({ className }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const pupil = useRef<SVGGElement>(null);
  const maskId = `eye-mask-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    if (!svg.current || !pupil.current) return;
    return registerEye(svg.current, pupil.current);
  }, []);

  return (
    <svg
      ref={svg}
      className={className ? `${styles.eye} ${className}` : styles.eye}
      viewBox="0 0 209 110.5"
      aria-hidden="true"
      focusable="false"
      data-eye
    >
      {/* Geometry exported from Figma (52:208); colors come from tokens via CSS. */}
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="209" height="111" style={{ maskType: 'alpha' }}>
        <path
          className={styles.maskShape}
          d="M13 33.5L0 54.5L5 75L23.5 90.5L68 110.5H112.5L160 104L199 75L209 54.5L190.5 29.5L155.5 7.5L115 0L68 4.5L32 18.5L13 33.5Z"
        />
      </mask>
      <g mask={`url(#${maskId})`}>
        <rect className={styles.white} x="-12" y="-11" width="248" height="167" />
        <g ref={pupil} className={styles.pupilContainer}>
          <path
            className={styles.pupil}
            d="M77.5714 -1.4803L54.8793 15.6921L42 38.3842V69.0493L54.8793 95.4212L77.5714 112.594L113.756 117.5L139.515 107.074L160.367 82.5419L166.5 54.3301L156.074 21.2118L131.542 -1.4803L101.49 -7L77.5714 -1.4803Z"
          />
          <path
            className={styles.iris}
            d="M107.623 35.931L89.8374 42.064L83.7044 60.4631L99.037 75.7956L114.983 73.9557L124.796 58.6231L119.276 42.064L107.623 35.931Z"
          />
        </g>
      </g>
    </svg>
  );
}
