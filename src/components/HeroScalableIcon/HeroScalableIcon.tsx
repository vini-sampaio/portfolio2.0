import type { SVGProps } from 'react';
import styles from './HeroScalableIcon.module.css';

type Props = Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> & {
  /** Style guide only: show the hover state without a pointer. */
  'data-force-state'?: 'hover';
};

/**
 * Figma: hero-scalable-icon (126:3174). The "scalable" badge in the hero headline. Decorative.
 * Size it with CSS (width); the viewBox keeps the Figma proportions.
 *
 * Hover (Figma state=hover, a CSS state): each corner bracket turns a quarter counterclockwise and
 * lands exactly on its hover position. The hover bracket is the default one rotated 90 degrees about
 * a pivot; the pivots (transform-origin, in viewBox units) are solved from the two Figma states.
 */
export function HeroScalableIcon({ className, ...rest }: Props) {
  return (
    <svg
      {...rest}
      className={className ? `${styles.icon} ${className}` : styles.icon}
      viewBox="0 0 118 118"
      aria-hidden="true"
      focusable="false"
    >
      {/* Geometry exported from Figma (126:3173 default, 126:3175 hover); colors come from tokens via CSS. */}
      <path
        className={styles.circle}
        d="M33.7143 5.23153L12.2069 21.5074L0 43.0148V72.0788L12.2069 97.0739L33.7143 113.35L68.0098 118L92.4236 108.118L112.187 84.867L118 58.1281L108.118 26.7389L84.867 5.23153L56.3842 0L33.7143 5.23153Z"
      />
      <path
        className={styles.bracket}
        d="M36.3744 59.0001L37.435 84.8095L61.1231 83.7489"
        strokeWidth="7"
        transformOrigin="64.5618 60.0613"
      />
      <path
        className={styles.bracket}
        d="M80.7487 61.1229L79.688 35.3135L55.9999 36.3742"
        strokeWidth="7"
        transformOrigin="52.5613 60.0618"
      />
    </svg>
  );
}
