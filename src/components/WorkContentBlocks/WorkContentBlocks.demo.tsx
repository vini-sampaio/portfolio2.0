import { styleguide } from '@/content/styleguide';
import { DemoNote } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { WorkContentBlocks } from './WorkContentBlocks';

const copy = styleguide.demos.contentBlocks;
const columns = [1, 2, 3, 4] as const;
const withoutEyebrow = { title: copy.block.title, body: copy.block.body };

export function WorkContentBlocksDemo({ preview }: { preview?: boolean }) {
  const frame = preview ? undefined : styles.sectionFrame;
  return (
    <>
      {preview ? null : <DemoNote>{copy.note}</DemoNote>}
      {columns.map((n) => (
        <figure key={n} className={styles.sectionFigure}>
          <figcaption className={styles.sectionCaption}>
            {copy.columns} {n}
          </figcaption>
          <div className={frame} data-demo={`work-content-blocks-${n}`}>
            <WorkContentBlocks columns={n} blocks={Array.from({ length: n }, () => copy.block)} />
          </div>
        </figure>
      ))}
      <figure className={styles.sectionFigure}>
        <figcaption className={styles.sectionCaption}>{copy.noEyebrow}</figcaption>
        <div className={frame} data-demo="work-content-blocks-no-eyebrow">
          <WorkContentBlocks columns={3} blocks={[withoutEyebrow, withoutEyebrow, withoutEyebrow]} />
        </div>
      </figure>
    </>
  );
}
