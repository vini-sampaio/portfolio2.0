import { Fragment } from 'react';
import styles from './ProximityText.module.css';

/**
 * Splits text into one span per letter for the proximity effect. Spaces stay plain text, so line
 * breaking and centring follow the text. Render inside a ProximityText, which is aria-hidden: the
 * accessible text is a single screen-reader copy next to it.
 */
export function Letters({ text }: { text: string }) {
  return (
    <>
      {text.split(/( +)/).map((part, i) =>
        part === '' ? null : part.startsWith(' ') ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <span key={i} className={styles.word}>
            {[...part].map((char, j) => (
              <span key={j} className={styles.letter} data-letter>
                {char}
              </span>
            ))}
          </span>
        ),
      )}
    </>
  );
}
