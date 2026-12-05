import type { ComponentType } from 'react';
import { ButtonDemo } from '@/components/Button/Button.demo';
import { FooterDemo } from '@/components/Footer/Footer.demo';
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
];
