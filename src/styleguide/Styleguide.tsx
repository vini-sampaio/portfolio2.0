import { styleguide as copy } from '@/content/styleguide';
import { figmaSource } from './figmaSource';
import { Section } from './Section';
import styles from './Styleguide.module.css';
import { ColorSection } from './sections/ColorSection';
import { ComponentsSection } from './sections/ComponentsSection';
import { IconSection } from './sections/IconSection';
import { LayoutSection } from './sections/LayoutSection';
import { MotionSection } from './sections/MotionSection';
import { OtherSection } from './sections/OtherSection';
import { RadiusSection } from './sections/RadiusSection';
import { SpacingSection } from './sections/SpacingSection';
import { TypographySection } from './sections/TypographySection';

const s = copy.sections;
const foundations = [s.color, s.typography, s.spacing, s.radius, s.layout, s.motion, s.icons, s.other];

export function Styleguide() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{copy.title}</h1>
        <p className={styles.intro}>{copy.intro}</p>
        <p className={styles.source}>
          {copy.source} {figmaSource.exportedAt}
        </p>
      </header>

      <div className={styles.body}>
        <nav className={styles.nav} aria-label={copy.navLabel}>
          <p className={styles.navGroup}>{copy.groups.foundations}</p>
          <ul className={styles.navList}>
            {foundations.map((section) => (
              <li key={section.id}>
                <a className={styles.navLink} href={`#${section.id}`}>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.navGroup}>{copy.groups.components}</p>
          <ul className={styles.navList}>
            <li>
              <a className={styles.navLink} href={`#${s.components.id}`}>
                {s.components.title}
              </a>
            </li>
          </ul>
        </nav>

        <main id="main" className={styles.main}>
          <Section {...s.color}>
            <ColorSection />
          </Section>
          <Section {...s.typography}>
            <TypographySection />
          </Section>
          <Section {...s.spacing}>
            <SpacingSection />
          </Section>
          <Section {...s.radius}>
            <RadiusSection />
          </Section>
          <Section {...s.layout}>
            <LayoutSection />
          </Section>
          <Section {...s.motion}>
            <MotionSection />
          </Section>
          <Section {...s.icons}>
            <IconSection />
          </Section>
          <Section {...s.other}>
            <OtherSection />
          </Section>
          <Section {...s.components}>
            <ComponentsSection />
          </Section>
        </main>
      </div>
    </div>
  );
}
