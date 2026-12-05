/**
 * The only place asset paths are written. Components import from here, never from a path.
 *
 * Images: static imports, so next/image gets width, height and a blur placeholder automatically.
 *   import heroEye from './home/home-hero-eye.svg';
 * Runtime media fetched by URL (video, .glb): files live in public/media/<page>/, listed here as strings.
 *
 * Naming: <page>-<section>-<subject>[-<variant>][-fpo].<ext>  (see docs/CONTENT.md)
 */
export const assets = {
  shared: {},
  home: {},
  workDetail: {},
  about: {},
  lab: {},
} as const;
