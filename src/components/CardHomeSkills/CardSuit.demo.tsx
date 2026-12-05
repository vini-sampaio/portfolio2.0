import { styleguide } from '@/content/styleguide';
import { DemoNote, DemoSurface } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { CardSuit } from './CardSuit';
import { suits } from './suits';

const copy = styleguide.demos.cardSuit;

export function CardSuitDemo() {
  return (
    <>
      <DemoNote>{copy.note}</DemoNote>
      <DemoSurface surface="black" title={copy.surface}>
        <div className={styles.row}>
          {suits.map((suit) => (
            <div key={suit} className={styles.fit} data-demo={`card-suit-${suit}`}>
              <CardSuit suit={suit} className={styles.suit} />
            </div>
          ))}
        </div>
      </DemoSurface>
    </>
  );
}
