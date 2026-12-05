import { styleguide } from '@/content/styleguide';
import { DemoNote, DemoSurface } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { Letters } from './Letters';
import { ProximityText } from './ProximityText';

const copy = styleguide.demos.proximity;

export function ProximityTextDemo() {
  return (
    <>
      <DemoNote>{copy.note}</DemoNote>
      <DemoSurface surface="blue" title={copy.surface}>
        <p className={styles.proximityTitle} data-demo="proximity">
          <span className="visually-hidden">{copy.sample}</span>
          <ProximityText>
            <Letters text={copy.sample} />
          </ProximityText>
        </p>
      </DemoSurface>
    </>
  );
}
