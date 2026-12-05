import { dimensionTokens } from '@/tokens/tokens';
import { Subsection } from '../Section';
import { fmt } from '../format';
import styles from '../Styleguide.module.css';

const groups = ['gap', 'inset', 'layout'];

export function SpacingSection() {
  return (
    <>
      {groups.map((group) => (
        <Subsection key={group} title={group}>
          <ul className={styles.barList}>
            {dimensionTokens
              .filter((t) => t.name.startsWith(`${group}/`))
              .map((t) => (
                <li key={t.name} className={styles.barRow}>
                  <code className={styles.code}>{t.cssVar}</code>
                  <span className={styles.meta}>
                    {fmt.modes(t.desktop, 'mobile' in t ? t.mobile : t.desktop)}
                  </span>
                  <span className={styles.barTrack}>
                    <span className={styles.bar} style={{ width: `var(${t.cssVar})` }} />
                  </span>
                </li>
              ))}
          </ul>
        </Subsection>
      ))}
    </>
  );
}
