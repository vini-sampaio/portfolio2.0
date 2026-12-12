import { assets } from '@assets/index';
import { styleguide } from '@/content/styleguide';
import { workDetail } from '@/content/work';
import { DemoNote } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { CardWork } from '../CardWork';
import { MyWork, myWorkCardSizes } from './MyWork';

const copy = styleguide.demos.myWork;
const card = styleguide.demos.cardWork;

export function MyWorkDemo({ preview }: { preview?: boolean }) {
  return (
    <>
      {preview ? null : <DemoNote>{copy.note}</DemoNote>}
      <div className={preview ? undefined : styles.sectionFrame} data-demo="my-work">
        <MyWork title={workDetail.otherProjects} dotLabels={copy.projects.map((project) => project.title)} dotsLabel={workDetail.projectDots}>
          {copy.projects.map((project, i) => (
            <CardWork
              key={project.title}
              href={project.href}
              title={project.title}
              description={card.description}
              image={assets.shared.workCardPhoneFpo}
              cta={workDetail.cardCta(project.title)}
              sizes={myWorkCardSizes}
              data-force-state={i === 0 ? 'hover' : undefined}
            />
          ))}
        </MyWork>
      </div>
    </>
  );
}
