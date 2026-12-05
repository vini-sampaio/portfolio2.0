import { HomeCurves } from '@/sections/home/HomeCurves';
import { HomeHero } from '@/sections/home/HomeHero';
import { HomeSkills } from '@/sections/home/HomeSkills';
import { HomeWork } from '@/sections/home/HomeWork';
import styles from './page.module.css';

// Homepage, built section by section (docs/PAGES.md).
export default function HomePage() {
  return (
    <main id="main">
      <div className={styles.stage}>
        <HomeCurves />
        <HomeHero />
        <HomeSkills />
      </div>
      <HomeWork />
    </main>
  );
}
