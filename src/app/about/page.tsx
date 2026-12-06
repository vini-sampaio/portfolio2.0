import type { Metadata } from 'next';
import { MenuSpacer } from '@/components/Menu';
import { StickyStage } from '@/components/StickyStage';
import { about } from '@/content/about';
import { AboutHero } from '@/sections/about/AboutHero';
import { AboutReferences } from '@/sections/about/AboutReferences';
import { AboutTopics } from '@/sections/about/AboutTopics';
import styles from './page.module.css';

export const metadata: Metadata = { title: about.meta.title, description: about.meta.description };

// About (Figma Desktop-about 148:6090, Mobile-about 165:995), built section by section (docs/PAGES.md).
export default function AboutPage() {
  return (
    <main id="main" className={styles.page}>
      <MenuSpacer />
      <StickyStage>
        <AboutHero />
      </StickyStage>
      <AboutTopics />
      <AboutReferences />
    </main>
  );
}
