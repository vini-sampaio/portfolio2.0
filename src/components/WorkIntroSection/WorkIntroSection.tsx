import styles from './WorkIntroSection.module.css';

export type WorkIntroBlock = { title: string; body?: string };

export type WorkIntroSectionProps = {
  /** Figma "Intro": Display S title, optional body. */
  intro: WorkIntroBlock;
  /** Figma "Intro descriptive": H4 title, optional body. */
  detail?: WorkIntroBlock;
  className?: string;
};

/** Figma: work-intro-section (126:4129). Opens a chapter of a case study. */
export function WorkIntroSection({ intro, detail, className }: WorkIntroSectionProps) {
  return (
    <section className={className ? `${styles.section} ${className}` : styles.section}>
      <div className={styles.block}>
        <h2 className={styles.introTitle}>{intro.title}</h2>
        {intro.body ? <p className={styles.body}>{intro.body}</p> : null}
      </div>
      {detail ? (
        <div className={styles.block}>
          <h3 className={styles.detailTitle}>{detail.title}</h3>
          {detail.body ? <p className={styles.body}>{detail.body}</p> : null}
        </div>
      ) : null}
    </section>
  );
}
