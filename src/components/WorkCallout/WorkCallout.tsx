import styles from './WorkCallout.module.css';

/** body: blank lines (\n\n) split paragraphs. */
export type WorkCalloutBlock = { title: string; body: string };

/**
 * Figma: how-i-used-ai (583:1584). An outlined card inside the grid margin: H3 title and Body M
 * text side by side on desktop (0.8fr and 1fr columns), stacked on mobile. Used for the "How I
 * used AI" notes of a case study.
 */
export function WorkCallout({ title, body }: WorkCalloutBlock) {
  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.body}>{body}</p>
      </div>
    </section>
  );
}
