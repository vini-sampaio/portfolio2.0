import { styleguide } from '@/content/styleguide';
import { workDetail } from '@/content/work';
import { DemoNote } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { WorkHero } from './WorkHero';

const copy = styleguide.demos.workHero;

export function WorkHeroDemo({ preview }: { preview?: boolean }) {
  return (
    <>
      {preview ? null : <DemoNote>{copy.note}</DemoNote>}
      <div className={preview ? undefined : styles.sectionFrame} data-demo="work-hero">
        {/* h2 here: the style guide and the preview page have their own h1 */}
        <WorkHero headingLevel="h2" title={copy.title} description={copy.description} meta={copy.meta} metaLabel={workDetail.metaLabel} />
      </div>
    </>
  );
}
