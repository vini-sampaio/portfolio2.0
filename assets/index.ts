/**
 * The only place asset paths are written. Components import from here, never from a path.
 *
 * Images: static imports, so next/image gets width, height and a blur placeholder automatically.
 *   import heroEye from './home/home-hero-eye.svg';
 * Runtime media fetched by URL (video, .glb): files live in public/media/<page>/, listed here as strings.
 *
 * Naming: <page>-<section>-<subject>[-<variant>][-fpo].<ext>  (see docs/CONTENT.md)
 */
import sharedWorkCardPhoneFpo from './shared/shared-work-card-phone-fpo.jpg';

export const assets = {
  shared: {
    /** Placeholder project image from the Figma card-work component (2000x2000). */
    workCardPhoneFpo: sharedWorkCardPhoneFpo,
  },
  home: {},
  workDetail: {},
  about: {},
  lab: {},
} as const;
