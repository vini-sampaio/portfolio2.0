import type { ReactNode } from 'react';
import { CardSuit } from './CardSuit';
import { slotArtworkPath, type Suit } from './suits';
import styles from './CardHomeSkills.module.css';

export type CardHomeSkillsProps = {
  /** The skill, from content. */
  label: string;
  /** Suit in the top left and, upside down, bottom right corners. */
  suit: Suit;
  /** Figma image-slot. Empty shows the slot's default artwork. */
  children?: ReactNode;
  className?: string;
};

/**
 * Figma: card-home-skills (126:5064). A playing card with a skill. The Figma device variants are
 * identical, so there is no breakpoint change; the page lays the cards out (Phase 3).
 */
export function CardHomeSkills({ label, suit, children, className }: CardHomeSkillsProps) {
  return (
    <div className={className ? `${styles.card} ${className}` : styles.card} data-suit={suit}>
      <div className={styles.slot}>
        {children ?? (
          <svg className={styles.artwork} viewBox="0 0 144.868 144.537" aria-hidden="true" focusable="false">
            <path d={slotArtworkPath} />
          </svg>
        )}
      </div>
      <p className={styles.label}>{label}</p>
      <CardSuit suit={suit} className={styles.suitTop} />
      <CardSuit suit={suit} className={styles.suitBottom} />
    </div>
  );
}
