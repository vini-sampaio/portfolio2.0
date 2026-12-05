import type { CSSProperties } from 'react';
import { curves } from './curves';
import styles from './HomeCurves.module.css';

/**
 * Decorative layer with the homepage signature curves, behind the content of the blue stage.
 * Positions are Figma page-frame pixels (unitless), multiplied by --frame-unit in CSS, so the
 * curves keep their place relative to the page edges at any width.
 */
export function HomeCurves() {
  return (
    <div className={styles.layer} aria-hidden="true">
      {curves.map((c) => (
        <svg
          key={c.id}
          className={styles.curve}
          data-device={c.device}
          data-edge={c.edge}
          viewBox={`0 0 ${c.width} ${c.height}`}
          style={{ '--_top': c.top, '--_width': c.width } as CSSProperties}
          focusable="false"
        >
          <path d={c.d} data-paint={c.paint} strokeWidth={c.strokeWidth} />
        </svg>
      ))}
    </div>
  );
}
