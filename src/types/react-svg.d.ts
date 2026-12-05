import 'react';

declare module 'react' {
  // T must match the original declaration to merge with it.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface SVGAttributes<T> {
    /** SVG 2 presentation attribute, rendered as transform-origin. React supports it; @types/react misses it. */
    transformOrigin?: string;
  }
}
