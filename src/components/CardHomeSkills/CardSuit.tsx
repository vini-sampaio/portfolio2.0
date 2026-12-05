import { suitPaths, type Suit } from './suits';
import styles from './CardSuit.module.css';

/**
 * Figma: _card-suit (208:2124). A playing card suit, faceted flat blue. Always decorative.
 * Size it with CSS (width); the viewBox keeps the Figma proportions.
 */
export function CardSuit({ suit, className }: { suit: Suit; className?: string }) {
  return (
    <svg
      className={className ? `${styles.suit} ${className}` : styles.suit}
      viewBox="0 0 160 160"
      aria-hidden="true"
      focusable="false"
      data-suit={suit}
    >
      <path d={suitPaths[suit]} />
    </svg>
  );
}
