import { WorkLink, type WorkLinkData } from '../WorkLink';
import styles from './WorkHero.module.css';

export type WorkHeroProps = {
  title: string;
  description: string;
  /** Year, role, discipline: shown in a row separated by dots. */
  meta: readonly string[];
  /** Accessible name of the meta list, from content. */
  metaLabel: string;
  /** Optional link under the details ("Try the app"; not in Figma). */
  link?: WorkLinkData;
  /** Added to the accessible name of an external link (from content). */
  newTab?: string;
  /** h1 on a case study (default). The style guide uses h2 to keep one h1 per page. */
  headingLevel?: 'h1' | 'h2';
  className?: string;
};

/** Figma: Work-Hero (126:4149). The top of a case study: title, summary and project details. */
export function WorkHero({ title, description, meta, metaLabel, link, newTab = '', headingLevel: Heading = 'h1', className }: WorkHeroProps) {
  return (
    <header className={className ? `${styles.hero} ${className}` : styles.hero}>
      <div className={styles.intro}>
        <Heading className={styles.title}>{title}</Heading>
        <div className={styles.description}>
          <p className={styles.summary}>{description}</p>
          <ul className={styles.meta} aria-label={metaLabel}>
            {meta.map((item) => (
              <li key={item} className={styles.metaItem}>
                {item}
              </li>
            ))}
          </ul>
          {link ? <WorkLink {...link} newTab={newTab} /> : null}
        </div>
      </div>
    </header>
  );
}
