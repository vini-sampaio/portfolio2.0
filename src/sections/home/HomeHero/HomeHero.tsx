import { HeroScalableIcon } from '@/components/HeroScalableIcon';
import { HomeEye } from '@/components/HomeEye';
import { Letters, ProximityText } from '@/components/ProximityText';
import { type HeroLinePart, home } from '@/content/home';
import styles from './HomeHero.module.css';

const copy = home.hero;

function Part({ part }: { part: HeroLinePart }) {
  if (typeof part === 'string') return <Letters text={part} />;
  if (part.slot === 'badge')
    return (
      <span className={`${styles.slot} ${styles.badgeSlot}`}>
        <HeroScalableIcon className={styles.badge} />
      </span>
    );
  if (part.slot === 'eye')
    return (
      <span className={`${styles.slot} ${styles.eyeSlot}`}>
        <HomeEye className={styles.eye} />
      </span>
    );
  return (
    <span className={`${styles.slot} ${styles.leadSlot}`}>
      <HomeEye className={styles.eyeLead} />
    </span>
  );
}

function Lines({ lines, device }: { lines: readonly (readonly HeroLinePart[])[]; device: 'desktop' | 'mobile' }) {
  return (
    <ProximityText className={styles.lines}>
      {lines.map((line, i) => (
        <span key={i} className={styles.line} data-device={device}>
          {line.map((part, j) => (
            <Part key={j} part={part} />
          ))}
        </span>
      ))}
    </ProximityText>
  );
}

/**
 * Figma: Desktop-home > Hero (74:1203), Mobile-home > Hero (133:264).
 * The headline is the page h1: one screen-reader copy, plus the visual lines (desktop and mobile
 * line breaks differ) whose letters react to the pointer. The scalable badge and the eyes sit in
 * slots between the words, so they move with them. Sets where the menu starts (--menu-start).
 */
export function HomeHero() {
  return (
    <section className={styles.hero} data-section="hero">
      <h1 className={styles.headline}>
        <span className="visually-hidden">{copy.headline}</span>
        <span className={styles.desktop}>
          <Lines lines={copy.lines.desktop} device="desktop" />
        </span>
        <span className={styles.mobile}>
          <Lines lines={copy.lines.mobile} device="mobile" />
        </span>
      </h1>
    </section>
  );
}
