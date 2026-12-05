import { assets } from '@assets/index';
import { styleguide } from '@/content/styleguide';
import { DemoNote } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { CardWork } from './CardWork';

const copy = styleguide.demos.cardWork;

export function CardWorkDemo() {
  const card = {
    href: copy.href,
    title: copy.title,
    description: copy.description,
    cta: copy.cta,
    image: assets.shared.workCardPhoneFpo,
    className: styles.workCard,
  };
  return (
    <>
      <DemoNote>{copy.note}</DemoNote>
      <div className={styles.workStage}>
        <p className={styles.workStageTitle}>{copy.surface}</p>
        <p className={styles.caption}>{copy.states.default}</p>
        <CardWork {...card} description={copy.descriptionLong} data-demo="card-work-default" />
        <p className={styles.caption}>{copy.states.hover}</p>
        <CardWork {...card} data-force-state="hover" data-demo="card-work-hover" />
      </div>
    </>
  );
}
