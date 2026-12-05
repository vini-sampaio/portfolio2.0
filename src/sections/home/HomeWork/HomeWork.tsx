import { assets } from '@assets/index';
import { CardWork } from '@/components/CardWork';
import { Letters, ProximityText } from '@/components/ProximityText';
import { home } from '@/content/home';
import { workDetail } from '@/content/work';
import { breakpoints } from '@/tokens/tokens';
import styles from './HomeWork.module.css';
import { WorkGrid } from './WorkGrid';

const copy = home.work;
const mobile = `(width < ${breakpoints.desktop}px) 100vw`;
/** Wide cards span two of three columns: 1st and 4th of every four (Figma's alternating rows). */
const isWide = (i: number) => i % 4 === 0 || i % 4 === 3;

/**
 * Figma: Desktop-home > My work (74:1248), Mobile-home > My work (133:267). The "Work" menu link
 * scrolls here (#work). Desktop: a three-column grid, rows alternate wide and narrow cards.
 * Mobile: a stack of open cards. The title reacts to the pointer like the hero headline.
 */
export function HomeWork() {
  return (
    <section id={copy.id} className={styles.work} data-section="work" aria-labelledby="work-title">
      <h2 id="work-title" className={styles.title}>
        <span className="visually-hidden">{copy.title}</span>
        <ProximityText>
          <Letters text={copy.title} />
        </ProximityText>
      </h2>
      <WorkGrid label={copy.title}>
        {copy.projects.map((project, i) => (
          <CardWork
            key={project.title}
            href={project.href}
            title={project.title}
            description={project.description}
            image={assets.shared.workCardPhoneFpo}
            cta={workDetail.cardCta}
            sizes={`${mobile}, ${isWide(i) ? '46vw' : '23vw'}`}
          />
        ))}
      </WorkGrid>
    </section>
  );
}
