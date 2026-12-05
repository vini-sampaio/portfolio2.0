import { styleguide } from '@/content/styleguide';
import { DemoNote, DemoSurface } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { HeroScalableIcon } from './HeroScalableIcon';

const copy = styleguide.demos.scalableIcon;

export function HeroScalableIconDemo() {
  return (
    <>
      <DemoNote>{copy.note}</DemoNote>
      <DemoSurface surface="blue" title={copy.surface}>
        <div className={styles.row}>
          <figure className={styles.figure}>
            <HeroScalableIcon className={styles.scalable} data-demo="scalable-default" />
            <figcaption className={styles.caption}>{copy.states.default}</figcaption>
          </figure>
          <figure className={styles.figure}>
            <HeroScalableIcon className={styles.scalable} data-force-state="hover" data-demo="scalable-hover" />
            <figcaption className={styles.caption}>{copy.states.hover}</figcaption>
          </figure>
          <figure className={styles.figure}>
            <HeroScalableIcon className={styles.scalableSmall} />
            <figcaption className={styles.caption}>{copy.states.mobile}</figcaption>
          </figure>
        </div>
      </DemoSurface>
    </>
  );
}
