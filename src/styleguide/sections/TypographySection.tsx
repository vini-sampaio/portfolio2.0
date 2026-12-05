import { styleguide as copy } from '@/content/styleguide';
import { typeStyles } from '@/tokens/tokens';
import { fmt } from '../format';
import styles from '../Styleguide.module.css';

export function TypographySection() {
  return (
    <ul className={styles.typeList}>
      {typeStyles.map((t) => {
        const isDisplay = t.group.startsWith('display') || /^h[1-3]$/.test(t.group);
        const sample = isDisplay ? copy.sections.typography.shortSample : copy.sections.typography.sample;
        return (
          <li key={t.group} className={styles.typeRow}>
            <div className={styles.typeMeta}>
              <span className={styles.swatchName}>{t.label}</span>
              <code className={styles.code}>{fmt.className(t.className)}</code>
              <span className={styles.meta}>
                {fmt.typeSpec('desktop', t.desktop)}
              </span>
              <span className={styles.meta}>
                {fmt.typeSpec('mobile', t.mobile)}
              </span>
            </div>
            <p className={`${t.className} ${styles.typeSample}`}>{sample}</p>
          </li>
        );
      })}
    </ul>
  );
}
