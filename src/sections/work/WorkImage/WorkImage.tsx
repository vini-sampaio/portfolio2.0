'use client';

import { motion } from 'motion/react';
import Image, { type StaticImageData } from 'next/image';
import { inView, reveal } from '@/motion/presets';
import styles from './WorkImage.module.css';

/**
 * Figma: the "image" frames of Desktop-project (126:3959) and Mobile-project (126:4340): a
 * full-width image inset by the grid gutter, radius/xl, at the image's own proportions.
 * appear: rises and fades in when scrolled into view, once (the homepage card reveal); the first
 * image of a page is already on screen and stays still. Reduced motion keeps the fade only.
 * spaceAbove: 'xl' adds inset/xl above the image; 'xl-desktop' only on desktop (none on mobile).
 */
export function WorkImage({ image, alt, priority, appear, spaceAbove }: { image: StaticImageData; alt: string; priority?: boolean; appear?: boolean; spaceAbove?: 'xl' | 'xl-desktop' }) {
  const space = spaceAbove === 'xl' ? styles.spaceAboveXl : spaceAbove === 'xl-desktop' ? styles.spaceAboveXlDesktop : undefined;
  return (
    <motion.figure className={space ? `${styles.frame} ${space}` : styles.frame} variants={appear ? reveal : undefined} initial={appear ? 'hidden' : false} whileInView={appear ? 'visible' : undefined} viewport={inView}>
      <Image src={image} alt={alt} sizes="100vw" placeholder="blur" priority={priority} className={styles.image} />
    </motion.figure>
  );
}

/**
 * A group of images that appear together, as one reveal, when scrolled into view (the first is
 * the trigger). bleed: full page width with square corners, no gutter inset.
 */
export function WorkImageGroup({
  images,
  bleed,
  spaceAbove,
}: {
  images: { image: StaticImageData; alt: string }[];
  bleed?: boolean;
  spaceAbove?: 'xl';
}) {
  const className = [styles.frame, bleed && styles.bleed, spaceAbove && styles.spaceAboveXl].filter(Boolean).join(' ');
  return (
    <motion.div className={className} variants={reveal} initial="hidden" whileInView="visible" viewport={inView}>
      {images.map(({ image, alt }) => (
        <figure key={image.src} className={styles.groupItem}>
          <Image src={image} alt={alt} sizes="100vw" placeholder="blur" className={bleed ? styles.imageSquare : `${styles.imageSquare} ${styles.imageJoined}`} />
        </figure>
      ))}
    </motion.div>
  );
}
