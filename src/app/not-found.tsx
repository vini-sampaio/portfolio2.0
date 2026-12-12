import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { HomeEye } from '@/components/HomeEye';
import { MenuSpacer } from '@/components/Menu';
import { site } from '@/content/site';
import styles from './not-found.module.css';

const copy = site.notFound;

export const metadata: Metadata = { title: copy.metaTitle };

/**
 * 404 (no Figma frame yet; built from the site's parts): on blue, a Display XXL "404" whose 0 is
 * the home hero eye (it follows the pointer, like on the home page), a short line and a button
 * home. The heading reads "404, page not found"; the drawn digits are decorative.
 */
export default function NotFound() {
  return (
    <main id="main" className={styles.page}>
      <MenuSpacer />
      <div className={styles.content}>
        <h1 className={styles.code}>
          <span className="visually-hidden">{copy.heading}</span>
          <span className={styles.digits} aria-hidden="true">
            <span>{copy.digit}</span>
            <HomeEye className={styles.eye} />
            <span>{copy.digit}</span>
          </span>
        </h1>
        <p className={styles.text}>{copy.text}</p>
        <Button href={copy.ctaHref} icon="trailing" label={copy.cta} />
      </div>
    </main>
  );
}
