'use client';

import { motion } from 'motion/react';
import Image, { type StaticImageData } from 'next/image';
import { assets } from '@assets/index';
import { type RefsLinePart, about } from '@/content/about';
import { inView, popIn, stagger } from '@/motion/presets';
import { breakpoints } from '@/tokens/tokens';
import styles from './AboutReferences.module.css';

const copy = about.references;
const sizes = `(width < ${breakpoints.desktop}px) 15vw, 7vw`;

/** One reference image; it pops in with its statement (parent variants). */
function Picture({ image, className }: { image: StaticImageData; className: string }) {
  return (
    <motion.span className={className} variants={popIn}>
      <Image src={image} alt="" sizes={sizes} className={styles.image} />
    </motion.span>
  );
}

function Lines({ lines, images }: { lines: RefsLinePart[][]; images: (slot: number) => StaticImageData }) {
  return lines.map((line, i) => (
    <span key={i} className={styles.line} aria-hidden="true">
      {line.map((part, j) =>
        typeof part === 'string' ? (
          <span key={j}>{part}</span>
        ) : (
          <span key={j} className={styles.slot} data-slot={part.slot}>
            <Picture image={images(part.slot)} className={styles.inline} />
          </span>
        ),
      )}
    </span>
  ));
}

/**
 * Figma: Desktop-about > personal references (152:7571), Mobile-about (165:999).
 * Desktop: an intro line and a Display XL statement on blue, with three images in the gaps between
 * the words and eight more scattered around it. Mobile: a Display M statement in blue on white,
 * worded differently, with four images. Each statement is read once by screen readers; the
 * images are a mood collage (decorative). Annotation: the images pop up one by one; only the
 * scattered ones float (the three inline ones stay still). Reduced motion: fade in, no floating.
 */
export function AboutReferences() {
  return (
    <section className={styles.section} data-section="about-references">
      <div className={styles.desktop}>
        <p className={styles.intro}>{copy.intro}</p>
        <motion.h2 className={styles.statement} variants={stagger('slow')} initial="hidden" whileInView="visible" viewport={inView}>
          <span className="visually-hidden">{copy.desktop.statement}</span>
          <Lines lines={copy.desktop.lines} images={(slot) => assets.about.referencesInline[slot - 1]} />
          <span className={styles.floats} aria-hidden="true">
            {assets.about.referencesFloat.map((image, i) => (
              <span key={i} className={styles.float} data-float={i + 1}>
                <Picture image={image} className={styles.drift} />
              </span>
            ))}
          </span>
        </motion.h2>
      </div>
      <motion.h2 className={styles.mobile} variants={stagger('slow')} initial="hidden" whileInView="visible" viewport={inView}>
        <span className="visually-hidden">{copy.mobile.statement}</span>
        <Lines lines={copy.mobile.lines} images={() => assets.about.referencesMobile} />
      </motion.h2>
    </section>
  );
}
