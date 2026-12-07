import { type WorkContentBlock, WorkContentBlocksCard } from './WorkContentBlocksCard';
import styles from './WorkContentBlocks.module.css';

export type WorkContentBlocksProps = {
  /** Figma columns. 1 keeps the two-column grid with one block, as in Figma. More blocks than columns wrap. */
  columns: 1 | 2 | 3 | 4;
  blocks: readonly WorkContentBlock[];
  /** Added to the accessible name of external links (from content). */
  newTab?: string;
  className?: string;
};

/** Figma: work-content-blocks (126:3344). A row of text blocks on desktop, a stack on mobile. */
export function WorkContentBlocks({ columns, blocks, newTab, className }: WorkContentBlocksProps) {
  return (
    <div className={className ? `${styles.blocks} ${className}` : styles.blocks} data-columns={columns}>
      {blocks.map((block, i) => (
        <WorkContentBlocksCard key={`${i}-${block.title ?? ''}`} {...block} newTab={newTab} />
      ))}
    </div>
  );
}
