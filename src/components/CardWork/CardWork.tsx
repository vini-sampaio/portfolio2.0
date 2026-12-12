'use client';

import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { type CSSProperties, useEffect, useId, useRef } from 'react';
import { breakpoints } from '@/tokens/tokens';
import { Button } from '../Button';
import styles from './CardWork.module.css';

export type CardWorkProps = {
  href: string;
  title: string;
  description: string;
  /** Static import from assets/index.ts. Decorative: the title names the link. */
  image: StaticImageData;
  /** Label of the button drawn in the card (icon only on desktop, with the label on mobile). Also the link's accessible name: name the project ("See Lix App"). */
  cta: string;
  /** next/image sizes. The parent grid knows the real width; pass it from there. */
  sizes?: string;
  headingLevel?: 'h2' | 'h3';
  priority?: boolean;
  className?: string;
  /** Style guide only: show the hover state without a pointer. */
  'data-force-state'?: 'hover';
};

const defaultSizes = `(width < ${breakpoints.desktop}px) 100vw, 50vw`;

/**
 * Figma: card-work (122:1728). The whole card is clickable: an empty link covers it, named by the
 * cta ("See <project>", the label drawn on the button) and described by the description (the accessible card pattern; no nested controls, and the
 * visible text stays plain text). The button is a presentational look-alike.
 *
 * Desktop: the image covers the card (state=default). On hover or keyboard focus it lifts by the
 * content height to uncover the title, description and button (state=hover). All movement is
 * transform; this component only measures two values for the CSS:
 *   --_content-h   how far the image lifts
 *   --_media-scale the zoom that reproduces Figma's re-crop of the shorter image box
 * Devices without hover show the hover state, like mobile.
 * Mobile: Figma has only state=hover, so the card is always open, in normal flow.
 */
export function CardWork({
  href,
  title,
  description,
  image,
  cta,
  sizes = defaultSizes,
  headingLevel: Heading = 'h3',
  priority,
  className,
  ...rest
}: CardWorkProps) {
  const card = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const el = card.current;
    const panel = content.current;
    if (!el || !panel) return;
    const aspect = image.width / image.height;
    // object-fit: cover scales by max(W / iw, H / ih); the ratio between two box heights is what we need.
    const cover = (width: number, height: number) => Math.max(width / aspect, height);
    const measure = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      const contentHeight = panel.offsetHeight;
      const visible = Math.max(height - contentHeight, 0);
      el.style.setProperty('--_content-h', `${contentHeight}px`);
      el.style.setProperty('--_media-scale', String(cover(width, visible) / cover(width, height)));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(panel);
    return () => observer.disconnect();
  }, [image.width, image.height]);

  return (
    <div {...rest} ref={card} className={className ? `${styles.card} ${className}` : styles.card}>
      <div ref={content} className={styles.content}>
        <div className={styles.text}>
          <Heading id={titleId} className={styles.title}>
            {title}
          </Heading>
          <p id={descriptionId} className={styles.description}>
            {description}
          </p>
        </div>
        <Button presentational variant="secondary" size="small" icon="only" label={cta} className={styles.ctaIcon} />
        <Button presentational variant="secondary" size="small" icon="trailing" label={cta} className={styles.ctaFull} />
      </div>
      <div className={styles.mediaClip}>
        <div className={styles.media}>
          {/* --_aspect sizes the photo to its cover size, so zooming it never uncovers the card edges */}
          <div className={styles.mediaInner} style={{ '--_aspect': image.width / image.height } as CSSProperties}>
            <div className={styles.photo}>
              <Image src={image} alt="" fill sizes={sizes} priority={priority} placeholder="blur" className={styles.image} />
            </div>
          </div>
        </div>
      </div>
      {/* The link covers the card: named by the cta, described by the description, no text of its own. */}
      <Link href={href} className={styles.link} aria-label={cta} aria-describedby={descriptionId} />
    </div>
  );
}
