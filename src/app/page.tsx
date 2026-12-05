import { HomeCurves } from '@/sections/home/HomeCurves';
import { HomeHero } from '@/sections/home/HomeHero';
import { HomeSkills } from '@/sections/home/HomeSkills';
import { HomeStage } from '@/sections/home/HomeStage';
import { HomeWork } from '@/sections/home/HomeWork';

// Homepage, built section by section (docs/PAGES.md).
export default function HomePage() {
  return (
    <main id="main">
      <HomeStage>
        <HomeCurves />
        <HomeHero />
        <HomeSkills />
      </HomeStage>
      <HomeWork />
    </main>
  );
}
