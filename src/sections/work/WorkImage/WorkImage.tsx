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
 */
export function WorkImage({ image, alt, priority, appear }: { image: StaticImageData; alt: string; priority?: boolean; appear?: boolean }) {
  return (
    <motion.figure className={styles.frame} variants={appear ? reveal : undefined} initial={appear ? 'hidden' : false} whileInView={appear ? 'visible' : undefined} viewport={inView}>
      <Image src={image} alt={alt} sizes="100vw" placeholder="blur" priority={priority} className={styles.image} />
    </motion.figure>
  );
}
