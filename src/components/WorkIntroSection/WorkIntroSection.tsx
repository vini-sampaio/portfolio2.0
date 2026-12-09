import { WorkLink, type WorkLinkData } from '../WorkLink';
import styles from './WorkIntroSection.module.css';

/** body: blank lines (\n\n) split paragraphs. link: optional, under the body (not in Figma). */
export type WorkIntroBlock = { title: string; body?: string; link?: WorkLinkData };

export type WorkIntroSectionProps = {
  /** Figma "Intro": Display S title, optional body. */
  intro: WorkIntroBlock;
  /** Figma "Intro descriptive": H4 title, optional body. */
  detail?: WorkIntroBlock;
  /** Added to the accessible name of external links (from content). */
  newTab?: string;
  className?: string;
};

/** Figma: work-intro-section (126:4129). Opens a chapter of a case study. */
export function WorkIntroSection({ intro, detail, newTab = '', className }: WorkIntroSectionProps) {
  return (
    <section className={className ? `${styles.section} ${className}` : styles.section}>
      <div className={styles.block}>
        <h2 className={styles.introTitle}>{intro.title}</h2>
        {intro.body ? <p className={styles.body}>{intro.body}</p> : null}
        {intro.link ? (
          <div className={styles.link}>
            <WorkLink {...intro.link} newTab={newTab} />
          </div>
        ) : null}
      </div>
      {detail ? (
        <div className={styles.block}>
          <h3 className={styles.detailTitle}>{detail.title}</h3>
          {detail.body ? <p className={styles.body}>{detail.body}</p> : null}
          {detail.link ? (
          <div className={styles.link}>
            <WorkLink {...detail.link} newTab={newTab} />
          </div>
        ) : null}
        </div>
      ) : null}
    </section>
  );
}
