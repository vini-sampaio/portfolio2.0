import { WorkLink, type WorkLinkData } from '../WorkLink';
import styles from './WorkContentBlocks.module.css';

export type WorkContentBlock = {
  /** Figma eyebrow (boolean property): shown when set. */
  eyebrow?: string;
  /** Optional for a closing paragraph with no heading (not in Figma). */
  title?: string;
  /** Blank lines (\n\n) split paragraphs. */
  body: string;
  /** Optional link under the body (not in Figma; added for case studies, see docs/DECISIONS.md). */
  link?: WorkLinkData;
};

/** Figma: _work-content-blocks-card (126:3748). One text block; lives inside WorkContentBlocks. */
export function WorkContentBlocksCard({ eyebrow, title, body, link, newTab = '' }: WorkContentBlock & { newTab?: string }) {
  return (
    <div className={styles.card}>
      {title ? (
        <hgroup className={styles.heading}>
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          <h3 className={styles.title}>{title}</h3>
        </hgroup>
      ) : null}
      <p className={styles.body}>{body}</p>
      {link ? (
        <div className={styles.link}>
          <WorkLink {...link} newTab={newTab} />
        </div>
      ) : null}
    </div>
  );
}
