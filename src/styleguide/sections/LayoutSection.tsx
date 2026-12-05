import { styleguide as copy } from '@/content/styleguide';
import { dimensionTokens } from '@/tokens/tokens';
import { Subsection } from '../Section';
import styles from '../Styleguide.module.css';

const COLUMNS = Array.from({ length: 12 }, (_, i) => i);

export function LayoutSection() {
  const scale = dimensionTokens.filter((t) => t.collection === 'Primitives');
  return (
    <>
      <div className={styles.gridDemo} aria-hidden="true">
        {COLUMNS.map((i) => (
          <span key={i} className={styles.gridColumn} />
        ))}
      </div>
      <Subsection title={copy.sections.layout.scale}>
        <ul className={styles.scaleList}>
          {scale.map((t) => (
            <li key={t.name} className={styles.scaleItem}>
              <code className={styles.code}>{t.cssVar}</code>
            </li>
          ))}
        </ul>
      </Subsection>
    </>
  );
}
