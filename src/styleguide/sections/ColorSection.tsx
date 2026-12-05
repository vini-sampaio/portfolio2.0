import { styleguide as copy } from '@/content/styleguide';
import { colorTokens } from '@/tokens/tokens';
import { Subsection } from '../Section';
import styles from '../Styleguide.module.css';

type ColorToken = (typeof colorTokens)[number];

function groupOf(token: ColorToken) {
  if (token.collection === 'Primitives') return copy.sections.color.primitives;
  const parts = token.name.split('/');
  return parts.slice(0, parts.length > 2 ? 2 : 1).join(' / ');
}

export function ColorSection() {
  const groups = new Map<string, ColorToken[]>();
  for (const token of colorTokens) {
    const g = groupOf(token);
    groups.set(g, [...(groups.get(g) ?? []), token]);
  }
  return (
    <>
      {[...groups.entries()].map(([group, tokens]) => (
        <Subsection key={group} title={group}>
          <ul className={styles.swatches}>
            {tokens.map((t) => (
              <li key={t.name} className={styles.swatch}>
                <span className={styles.swatchChip} style={{ background: `var(${t.cssVar})` }} />
                <span className={styles.swatchName}>{t.name.split('/').slice(-1)[0]}</span>
                <code className={styles.code}>{t.cssVar}</code>
                <span className={styles.meta}>
                  {t.value}
                  {t.alias ? ` · ${t.alias}` : ''}
                </span>
              </li>
            ))}
          </ul>
        </Subsection>
      ))}
    </>
  );
}
