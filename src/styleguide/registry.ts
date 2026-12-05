import type { ComponentType } from 'react';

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

export const demos: Demo[] = [];
