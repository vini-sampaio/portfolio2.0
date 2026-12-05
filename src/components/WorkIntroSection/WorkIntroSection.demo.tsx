import { styleguide } from '@/content/styleguide';
import { DemoNote } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { WorkIntroSection } from './WorkIntroSection';

const copy = styleguide.demos.workIntro;

export function WorkIntroSectionDemo({ preview }: { preview?: boolean }) {
  const frame = preview ? undefined : styles.sectionFrame;
  return (
    <>
      {preview ? null : <DemoNote>{copy.note}</DemoNote>}
      <div className={frame} data-demo="work-intro-section">
        <WorkIntroSection intro={copy.intro} detail={copy.detail} />
      </div>
      <div className={frame} data-demo="work-intro-section-intro-only">
        <WorkIntroSection intro={{ title: copy.intro.title }} />
      </div>
    </>
  );
}
