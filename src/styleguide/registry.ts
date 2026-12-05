import type { ComponentType } from 'react';
import { ButtonDemo } from '@/components/Button/Button.demo';
import { CardHomeSkillsDemo } from '@/components/CardHomeSkills/CardHomeSkills.demo';
import { CardSuitDemo } from '@/components/CardHomeSkills/CardSuit.demo';
import { CardWorkDemo } from '@/components/CardWork/CardWork.demo';
import { FooterDemo } from '@/components/Footer/Footer.demo';
import { HeroScalableIconDemo } from '@/components/HeroScalableIcon/HeroScalableIcon.demo';
import { HomeEyeDemo } from '@/components/HomeEye/HomeEye.demo';
import { MenuDemo } from '@/components/Menu/Menu.demo';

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
  Demo: ComponentType;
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
];
