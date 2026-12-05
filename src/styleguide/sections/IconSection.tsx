import { Icon, iconNames } from '@/components/Icon';
import { styleguide as copy } from '@/content/styleguide';
import { icon } from '@/tokens/tokens';
import { Subsection } from '../Section';
import { fmt } from '../format';
import styles from '../Styleguide.module.css';

export function IconSection() {
  return (
    <>
      <ul className={styles.iconGrid}>
        {iconNames.map((name) => (
          <li key={name} className={styles.iconItem}>
            <Icon name={name} />
            <code className={styles.code}>{name}</code>
          </li>
        ))}
      </ul>
      <Subsection title={copy.sections.icons.specs}>
        <ul className={styles.specList}>
          {Object.entries(icon).map(([key, value]) => (
            <li key={key} className={styles.meta}>
              {fmt.keyValue(key, value)}
            </li>
          ))}
        </ul>
      </Subsection>
    </>
  );
}
