import type { ComponentType } from 'react';
import { ButtonDemo } from '@/components/Button/Button.demo';
import { CardHomeSkillsDemo } from '@/components/CardHomeSkills/CardHomeSkills.demo';
import { CardSuitDemo } from '@/components/CardHomeSkills/CardSuit.demo';
import { CardWorkDemo } from '@/components/CardWork/CardWork.demo';
import { FooterDemo } from '@/components/Footer/Footer.demo';
import { HeroScalableIconDemo } from '@/components/HeroScalableIcon/HeroScalableIcon.demo';
import { HomeEyeDemo } from '@/components/HomeEye/HomeEye.demo';
import { MenuDemo } from '@/components/Menu/Menu.demo';
import { MyWorkDemo } from '@/components/MyWork/MyWork.demo';
import { ProximityTextDemo } from '@/components/ProximityText/ProximityText.demo';
import { WorkContentBlocksDemo } from '@/components/WorkContentBlocks/WorkContentBlocks.demo';
import { WorkHeroDemo } from '@/components/WorkHero/WorkHero.demo';
import { WorkIntroSectionDemo } from '@/components/WorkIntroSection/WorkIntroSection.demo';

/**
 * Every component's demo, rendered on /components. Adding a component means adding its
 * Component.demo.tsx here (part of its definition of done, see CLAUDE.md).
 */
export type Demo = {
  id: string;
  /** Component name as in Figma */
  figmaName: string;
  /** Figma node id of the component set */
  figmaNode: string;
  /** preview: rendered on /components/preview at full page width, without notes or frames. */
  Demo: ComponentType<{ preview?: boolean }>;
  /** A page-width section: also shown on /components/preview. */
  section?: boolean;
};

export const demos: Demo[] = [
  { id: 'button', figmaName: 'Button', figmaNode: '111:607', Demo: ButtonDemo },
  { id: 'home-eye', figmaName: '_home_eye', figmaNode: '52:208', Demo: HomeEyeDemo },
  { id: 'menu', figmaName: 'Menu and _button-menu', figmaNode: '190:7729', Demo: MenuDemo },
  { id: 'footer', figmaName: 'Footer', figmaNode: '202:9685', Demo: FooterDemo },
  { id: 'card-suit', figmaName: '_card-suit', figmaNode: '208:2124', Demo: CardSuitDemo },
  { id: 'hero-scalable-icon', figmaName: 'hero-scalable-icon', figmaNode: '126:3174', Demo: HeroScalableIconDemo },
  { id: 'card-home-skills', figmaName: 'card-home-skills', figmaNode: '126:5064', Demo: CardHomeSkillsDemo },
  { id: 'card-work', figmaName: 'card-work', figmaNode: '122:1728', Demo: CardWorkDemo },
  { id: 'proximity-text', figmaName: 'Proximity text (hero title annotation)', figmaNode: '74:1205', Demo: ProximityTextDemo },
  { id: 'work-hero', figmaName: 'Work-Hero', figmaNode: '126:4149', Demo: WorkHeroDemo, section: true },
  { id: 'work-intro-section', figmaName: 'work-intro-section', figmaNode: '126:4129', Demo: WorkIntroSectionDemo, section: true },
  { id: 'work-content-blocks', figmaName: 'work-content-blocks and _work-content-blocks-card', figmaNode: '126:3344', Demo: WorkContentBlocksDemo, section: true },
  { id: 'my-work', figmaName: 'My work', figmaNode: '208:2195', Demo: MyWorkDemo, section: true },
];
