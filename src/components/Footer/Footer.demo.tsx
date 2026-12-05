import { styleguide } from '@/content/styleguide';
import { DemoNote } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { Footer } from './Footer';

export function FooterDemo() {
  return (
    <>
      <DemoNote>{styleguide.demos.footer.note}</DemoNote>
      <div className={styles.bleed} data-demo="footer">
        <Footer />
      </div>
    </>
  );
}
