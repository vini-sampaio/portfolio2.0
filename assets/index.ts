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
import aboutHeroBrand01Fpo from './about/about-hero-brand-01-fpo.jpg';
import aboutReferencesInline01Fpo from './about/about-references-inline-01-fpo.jpg';
import aboutReferencesInline02Fpo from './about/about-references-inline-02-fpo.jpg';
import aboutReferencesInline03Fpo from './about/about-references-inline-03-fpo.jpg';
import aboutReferencesFloat01Fpo from './about/about-references-float-01-fpo.jpg';
import aboutReferencesFloat02Fpo from './about/about-references-float-02-fpo.jpg';
import aboutReferencesFloat03Fpo from './about/about-references-float-03-fpo.jpg';
import aboutReferencesFloat04Fpo from './about/about-references-float-04-fpo.jpg';
import aboutReferencesFloat05Fpo from './about/about-references-float-05-fpo.jpg';
import aboutReferencesFloat06Fpo from './about/about-references-float-06-fpo.jpg';
import aboutReferencesFloat07Fpo from './about/about-references-float-07-fpo.jpg';
import aboutReferencesFloat08Fpo from './about/about-references-float-08-fpo.jpg';
import aboutReferencesMobileFpo from './about/about-references-mobile-fpo.jpg';
import workDetailTemplateGallery01Fpo from './work-detail/template/work-detail-gallery-01-fpo.jpg';

export const assets = {
  shared: {
    /** Placeholder project image from the Figma card-work component (2000x2000). */
    workCardPhoneFpo: sharedWorkCardPhoneFpo,
  },
  home: {},
  workDetail: {
    template: {
      /** Placeholder gallery image from the Figma project page (2752x1536). */
      gallery01: workDetailTemplateGallery01Fpo,
    },
  },
  about: {
    /** Placeholder brand logo from the Figma About hero (cropped to the logo). */
    heroBrand01: aboutHeroBrand01Fpo,
    /** Placeholder references from Figma (1024px, saved at 256): inline in the statement, floating around it, mobile. */
    referencesInline: [aboutReferencesInline01Fpo, aboutReferencesInline02Fpo, aboutReferencesInline03Fpo],
    referencesFloat: [aboutReferencesFloat01Fpo, aboutReferencesFloat02Fpo, aboutReferencesFloat03Fpo, aboutReferencesFloat04Fpo, aboutReferencesFloat05Fpo, aboutReferencesFloat06Fpo, aboutReferencesFloat07Fpo, aboutReferencesFloat08Fpo],
    referencesMobile: aboutReferencesMobileFpo,
  },
  lab: {},
} as const;
