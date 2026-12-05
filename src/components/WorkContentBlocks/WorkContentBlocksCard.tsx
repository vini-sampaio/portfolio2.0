import styles from './WorkContentBlocks.module.css';

export type WorkContentBlock = {
  /** Figma eyebrow (boolean property): shown when set. */
  eyebrow?: string;
  title: string;
  body: string;
};

/** Figma: _work-content-blocks-card (126:3748). One text block; lives inside WorkContentBlocks. */
export function WorkContentBlocksCard({ eyebrow, title, body }: WorkContentBlock) {
  return (
    <div className={styles.card}>
      <hgroup className={styles.heading}>
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <h3 className={styles.title}>{title}</h3>
      </hgroup>
      <p className={styles.body}>{body}</p>
    </div>
  );
}
