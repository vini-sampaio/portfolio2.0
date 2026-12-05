import { home } from '@/content/home';
import { styleguide } from '@/content/styleguide';
import { DemoNote, DemoSurface } from '@/styleguide/demo/Demo';
import styles from '@/styleguide/demo/Demo.module.css';
import { CardHomeSkills } from './CardHomeSkills';

const copy = styleguide.demos.skills;

export function CardHomeSkillsDemo() {
  return (
    <>
      <DemoNote>{copy.note}</DemoNote>
      <DemoSurface surface="white" title={copy.homepage}>
        <div className={styles.row}>
          {home.skills.map((skill) => (
            <CardHomeSkills key={skill.label} label={skill.label} suit={skill.suit} />
          ))}
        </div>
      </DemoSurface>
      <DemoSurface surface="white" title={copy.figmaDefault.title}>
        <div className={styles.fit} data-demo="card-home-skills">
          <CardHomeSkills label={copy.figmaDefault.label} suit="hearts" />
        </div>
      </DemoSurface>
    </>
  );
}
