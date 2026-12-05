import { styleguide } from '@/content/styleguide';
import { DemoNote, DemoSurface } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { HomeEye } from './HomeEye';

const copy = styleguide.demos.eye;

export function HomeEyeDemo() {
  return (
    <>
      <DemoNote>{copy.note}</DemoNote>
      <DemoSurface surface="blue" title={copy.sizes.hero}>
        <div className={styles.row}>
          <HomeEye className={styles.eyeHero} />
          <HomeEye className={styles.eyeHero} />
        </div>
      </DemoSurface>
      <DemoSurface surface="blue" title={copy.sizes.menu}>
        <HomeEye className={styles.eyeMenu} />
      </DemoSurface>
    </>
  );
}
