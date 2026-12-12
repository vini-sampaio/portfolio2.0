import { Button } from '@/components/Button';
import { CardHomeSkills } from '@/components/CardHomeSkills';
import { home } from '@/content/home';
import { BlocksArtwork, CodeArtwork, ComponentsArtwork, EyeArtwork } from './artwork';
import styles from './HomeSkills.module.css';
import { SkillsCards } from './SkillsCards';

const copy = home.skillsSection;

/** The image-slot artwork per card (Figma), at its Figma width. */
function Artwork({ art }: { art: 'eye' | 'blocks' | 'components' | 'code' }) {
  if (art === 'eye') return <EyeArtwork className={styles.artEye} />;
  if (art === 'blocks') return <BlocksArtwork className={styles.artBlocks} />;
  if (art === 'components') return <ComponentsArtwork className={styles.artWide} />;
  return <CodeArtwork className={styles.artWide} />;
}

/**
 * Figma: Desktop-home > Hero Image (74:1226), Mobile-home > Skills (133:265) and About (133:266).
 * Desktop: the title's four words and the four skill cards placed on a table (composition tokens
 * --skills-*), then the statement and the About button. Mobile: title, a swipe row of cards,
 * the statement, a paragraph and a full-width button.
 * The title is an h2 read once; its visual copies (words, lines) are hidden from assistive tech.
 * Each card tilts toward the pointer (TiltCard).
 */
export function HomeSkills() {
  return (
    <section className={styles.skills} data-section="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className={styles.title}>
        <span className="visually-hidden">{copy.title}</span>
        <span className={styles.titleLines} aria-hidden="true">
          {copy.lines.map((line) => (
            <span key={line} className={styles.titleLine}>
              {line}
            </span>
          ))}
        </span>
      </h2>
      <div className={styles.table}>
        {copy.words.map((word, i) => (
          <span key={word} className={styles.word} data-word={i + 1} aria-hidden="true">
            {word}
          </span>
        ))}
        <SkillsCards label={copy.listLabel} dotLabels={home.skills.map((skill) => skill.label)} dotsLabel={copy.dotsLabel}>
          {home.skills.map((skill) => (
            <CardHomeSkills key={skill.label} label={skill.label} suit={skill.suit}>
              <Artwork art={skill.art} />
            </CardHomeSkills>
          ))}
        </SkillsCards>
      </div>
      <div className={styles.about}>
        <p className={styles.statement}>{copy.statement}</p>
        <p className={styles.body}>{copy.body}</p>
        <Button href={copy.ctaHref} icon="trailing" label={copy.cta} className={styles.ctaDesktop} />
        <Button href={copy.ctaHref} label={copy.cta} className={styles.ctaMobile} />
      </div>
    </section>
  );
}
