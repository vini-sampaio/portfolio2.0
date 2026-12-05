import { Button } from '@/components/Button';
import { CardHomeSkills } from '@/components/CardHomeSkills';
import { Letters, ProximityText } from '@/components/ProximityText';
import { home } from '@/content/home';
import { KettleArtwork } from './artwork';
import styles from './HomeSkills.module.css';
import { SkillsCards } from './SkillsCards';

const copy = home.skillsSection;

/**
 * Figma: Desktop-home > Hero Image (74:1226), Mobile-home > Skills (133:265) and About (133:266).
 * Desktop: the title's four words and the four skill cards placed on a table (composition tokens
 * --skills-*), then the statement and the About button. Mobile: title, a swipe row of cards with
 * dots, the statement, a paragraph and a full-width button.
 * The title is an h2 read once; its visual copies (words, lines) react to the pointer and are hidden.
 */
export function HomeSkills() {
  return (
    <section className={styles.skills} data-section="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className={styles.title}>
        <span className="visually-hidden">{copy.title}</span>
        <ProximityText className={styles.titleLines}>
          {copy.lines.map((line) => (
            <span key={line} className={styles.titleLine}>
              <Letters text={line} />
            </span>
          ))}
        </ProximityText>
      </h2>
      <div className={styles.table}>
        {copy.words.map((word, i) => (
          <span key={word} className={styles.word} data-word={i + 1}>
            <ProximityText>
              <Letters text={word} />
            </ProximityText>
          </span>
        ))}
        <SkillsCards label={copy.listLabel}>
          {home.skills.map((skill) => (
            <CardHomeSkills key={skill.label} label={skill.label} suit={skill.suit}>
              {'art' in skill ? <KettleArtwork className={styles.art} /> : undefined}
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
