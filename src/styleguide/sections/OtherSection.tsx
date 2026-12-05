import { otherTokens } from '@/tokens/tokens';
import styles from '../Styleguide.module.css';

export function OtherSection() {
  return (
    <ul className={styles.specList}>
      {otherTokens.map((t) => (
        <li key={t.cssVar} className={styles.otherRow}>
          <span className={styles.swatchName}>{t.group}</span>
          <code className={styles.code}>{t.cssVar}</code>
          <span className={styles.meta}>{t.value}</span>
        </li>
      ))}
    </ul>
  );
}
