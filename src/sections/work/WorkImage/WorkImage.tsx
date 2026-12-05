import Image, { type StaticImageData } from 'next/image';
import styles from './WorkImage.module.css';

/**
 * Figma: the "image" frames of Desktop-project (126:3959) and Mobile-project (126:4340): a
 * full-width image inset by the grid gutter, radius/xl, at the image's own proportions.
 */
export function WorkImage({ image, alt, priority }: { image: StaticImageData; alt: string; priority?: boolean }) {
  return (
    <figure className={styles.frame}>
      <Image src={image} alt={alt} sizes="100vw" placeholder="blur" priority={priority} className={styles.image} />
    </figure>
  );
}
