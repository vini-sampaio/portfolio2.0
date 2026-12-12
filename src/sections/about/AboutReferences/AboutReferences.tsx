'use client';

import { AnimatePresence, motion, useInView } from 'motion/react';
import Image, { type StaticImageData } from 'next/image';
import { type RefObject, useEffect, useRef, useState } from 'react';
import { assets } from '@assets/index';
import { type RefsLinePart, about } from '@/content/about';
import { inView, popIn, stagger } from '@/motion/presets';
import { breakpoints, motion as m } from '@/tokens/tokens';
import styles from './AboutReferences.module.css';

const copy = about.references;
const sizes = `(width < ${breakpoints.desktop}px) 15vw, 7vw`;
const fixed = assets.about.referencesFixed;
const pool = assets.about.referencesRandom;
const spots = 8;
const r = m.references;
const between = (a: number, b: number) => (a + Math.random() * (b - a)) * 1000;

/** One reference image; it pops in with its statement (parent variants). */
function Picture({ image, className }: { image: StaticImageData; className: string }) {
  return (
    <motion.span className={className} variants={popIn}>
      <Image src={image} alt="" sizes={sizes} className={styles.image} />
    </motion.span>
  );
}

/** Mobile has four images and Figma three fixed ones: the fourth borrows the first random image. */
const mobileImages = [...fixed, pool[0]];

/**
 * One scattered spot (desktop): shows a random image that is not on screen, keeps it for
 * stay-min to stay-max (pop out included, so never more than 8s), pops it out, waits gap-min to
 * gap-max and shows another. Spots run independently, so images come and go at different times.
 * Starts after `delay` once the statement is in view, and pauses while it is out of view. Reduced
 * motion: the first image stays.
 */
function RotatingSpot({ index, delay, active, onScreen }: { index: number; delay: number; active: boolean; onScreen: RefObject<Set<number>> }) {
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    if (!active) return;
    const taken = onScreen.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer: ReturnType<typeof setTimeout>;
    let current: number | null = null;
    const pick = () => {
      const free = pool.map((_, i) => i).filter((i) => !taken.has(i));
      return free[Math.floor(Math.random() * free.length)] ?? index;
    };
    const show = (i: number) => {
      current = i;
      taken.add(i);
      setShown(i);
      if (still) return;
      // the pop out (motion.duration.fast) counts toward the stay
      timer = setTimeout(hide, between(r.stayMin, r.stayMax) - m.duration.fast * 1000);
    };
    const hide = () => {
      const leaving = current;
      current = null;
      setShown(null);
      // free the image once its pop out is over, so no other spot shows it while it leaves
      timer = setTimeout(() => {
        if (leaving !== null) taken.delete(leaving);
        timer = setTimeout(() => show(pick()), between(r.gapMin, r.gapMax));
      }, m.duration.fast * 1000);
    };
    // the first round keeps the reading order (one by one); later rounds are random
    timer = setTimeout(() => show(taken.has(index) ? pick() : index), delay);
    return () => {
      clearTimeout(timer);
      if (current !== null) taken.delete(current);
    };
  }, [active, delay, index, onScreen]);

  return (
    <span className={styles.float} data-float={index + 1}>
      <AnimatePresence>
        {shown !== null && (
          <motion.span key={shown} className={styles.drift} data-image={shown + 1} variants={popIn} initial="hidden" animate="visible" exit="exit">
            <Image src={pool[shown]} alt="" sizes={sizes} className={styles.image} />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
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
 * the words and eight more scattered around it. Mobile: as desktop (intro, white statement on blue,
 * same wording), in Display M with its own line breaks and four images. Each statement is read once by screen readers; the
 * images are a mood collage (decorative). Images from Figma 427:6034: the three fixed ones sit in
 * the statement and stay; the eight scattered spots rotate through the eighteen random ones
 * (review: random, at most 8s each) and float. Everything pops in one by one when the statement
 * is reached. Reduced motion: fade in, no floating, no rotation.
 */
export function AboutReferences() {
  const statement = useRef<HTMLHeadingElement>(null);
  const reached = useInView(statement, { amount: inView.amount });
  const onScreen = useRef(new Set<number>());
  // the spots start after the three fixed images (stagger.slow apart) and run only while in view

  return (
    <section className={styles.section} data-section="about-references">
      <div className={styles.desktop}>
        <p className={styles.intro}>{copy.intro}</p>
        <motion.h2 ref={statement} className={styles.statement} variants={stagger('slow')} initial="hidden" whileInView="visible" viewport={inView}>
          <span className="visually-hidden">{copy.desktop.statement}</span>
          <Lines lines={copy.desktop.lines} images={(slot) => fixed[slot - 1]} />
          <span className={styles.floats} aria-hidden="true">
            {Array.from({ length: spots }, (_, i) => (
              <RotatingSpot key={i} index={i} delay={(fixed.length + i) * m.stagger.slow * 1000} active={reached} onScreen={onScreen} />
            ))}
          </span>
        </motion.h2>
      </div>
      <div className={styles.mobileBlock}>
        <p className={styles.intro}>{copy.intro}</p>
        <motion.h2 className={styles.mobile} variants={stagger('slow')} initial="hidden" whileInView="visible" viewport={inView}>
          <span className="visually-hidden">{copy.mobile.statement}</span>
          <Lines lines={copy.mobile.lines} images={(slot) => mobileImages[slot - 1]} />
        </motion.h2>
      </div>
    </section>
  );
}
