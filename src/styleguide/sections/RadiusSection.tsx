import { dimensionTokens } from '@/tokens/tokens';
import { fmt } from '../format';
import styles from '../Styleguide.module.css';

export function RadiusSection() {
  const radii = dimensionTokens.filter((t) => t.collection === 'Radius Semantics');
  return (
    <ul className={styles.radiusGrid}>
      {radii.map((t) => (
        <li key={t.name} className={styles.radiusItem}>
          <span className={styles.radiusBox} style={{ borderRadius: `var(${t.cssVar})` }} />
          <code className={styles.code}>{t.cssVar}</code>
          <span className={styles.meta}>{fmt.withAlias(fmt.px(t.desktop), t.alias)}</span>
        </li>
      ))}
    </ul>
  );
}
