import { Letters, ProximityText } from '@/components/ProximityText';
import { type AboutLinePart, about } from '@/content/about';
import { CatOneArtwork, CatTwoArtwork, GlobeArtwork } from './artwork';
import { BrandsCard } from './BrandsCard';
import { Clock } from './Clock';
import styles from './AboutHero.module.css';

const copy = about.hero;

function Slot({ slot }: { slot: Exclude<AboutLinePart, string>['slot'] }) {
  if (slot === 'clock')
    return (
      <span className={`${styles.slot} ${styles.clockSlot}`}>
        <Clock className={styles.clock} />
      </span>
    );
  if (slot === 'globe')
    return (
      <span className={`${styles.slot} ${styles.globeSlot}`}>
        <GlobeArtwork className={styles.globe} />
      </span>
    );
  if (slot === 'brands')
    return (
      <span className={`${styles.slot} ${styles.cardSlot}`}>
        <BrandsCard className={styles.card} />
      </span>
    );
  return (
    <span className={`${styles.slot} ${styles.catsSlot}`}>
      <CatOneArtwork className={styles.catOne} />
      <CatTwoArtwork className={styles.catTwo} />
    </span>
  );
}

/**
 * Figma: Desktop-about > Hero (148:6091), Mobile-about > Hero (165:997). "About me" is the page h1;
 * the statement (Display XXL) is read once as a sentence, its visual lines are hidden from
 * assistive tech, except the brands gallery, which stays operable. The clock, globe, brands card
 * and cats sit in slots between the words (composition tokens --about-*). "10 years", "Global
 * Brands" and "2 cats supervising" react to the pointer like the homepage headline (ProximityText).
 */
export function AboutHero() {
  return (
    <section className={styles.hero} data-section="about-hero" aria-labelledby="about-title">
      <h1 id="about-title" className={styles.title}>
        {copy.title}
      </h1>
      <div className={styles.statement}>
        <span className="visually-hidden">{copy.statement}</span>
        {copy.lines.map((line, i) => (
          <span
            key={i}
            className={styles.line}
            data-line={i + 1}
            data-tone={'tone' in line ? line.tone : undefined}
            // black on blue: accepted contrast exception (docs/DECISIONS.md)
            data-contrast-exception={'tone' in line ? 'black-on-blue' : undefined}
          >
            {line.parts.map((part, j) =>
              typeof part === 'string' ? (
                'proximity' in line && line.proximity ? (
                  // each word group is its own ProximityText, so the brands gallery stays outside the aria-hidden wrapper
                  <ProximityText key={j}>
                    <Letters text={part} />
                  </ProximityText>
                ) : (
                  <span key={j} aria-hidden="true">
                    {part}
                  </span>
                )
              ) : (
                <Slot key={j} slot={part.slot} />
              ),
            )}
          </span>
        ))}
      </div>
    </section>
  );
}
