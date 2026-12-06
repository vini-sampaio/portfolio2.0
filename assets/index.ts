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
import aboutHeroBrandCadillac from './about/about-hero-brand-cadillac.png';
import aboutHeroBrandAudi from './about/about-hero-brand-audi.png';
import aboutHeroBrandChevrolet from './about/about-hero-brand-chevrolet.png';
import aboutHeroBrandHonda from './about/about-hero-brand-honda.png';
import aboutHeroBrandAcura from './about/about-hero-brand-acura.png';
import aboutHeroBrandAstrazeneca from './about/about-hero-brand-astrazeneca.png';
import aboutHeroBrandWhirlpool from './about/about-hero-brand-whirlpool.png';
import aboutReferencesFixed01 from './about/about-references-fixed-01.jpg';
import aboutReferencesFixed02 from './about/about-references-fixed-02.jpg';
import aboutReferencesFixed03 from './about/about-references-fixed-03.jpg';
import aboutReferencesRandom01 from './about/about-references-random-01.jpg';
import aboutReferencesRandom02 from './about/about-references-random-02.jpg';
import aboutReferencesRandom03 from './about/about-references-random-03.jpg';
import aboutReferencesRandom04 from './about/about-references-random-04.jpg';
import aboutReferencesRandom05 from './about/about-references-random-05.jpg';
import aboutReferencesRandom06 from './about/about-references-random-06.jpg';
import aboutReferencesRandom07 from './about/about-references-random-07.jpg';
import aboutReferencesRandom08 from './about/about-references-random-08.jpg';
import aboutReferencesRandom09 from './about/about-references-random-09.jpg';
import aboutReferencesRandom10 from './about/about-references-random-10.jpg';
import aboutReferencesRandom11 from './about/about-references-random-11.jpg';
import aboutReferencesRandom12 from './about/about-references-random-12.jpg';
import aboutReferencesRandom13 from './about/about-references-random-13.jpg';
import aboutReferencesRandom14 from './about/about-references-random-14.jpg';
import aboutReferencesRandom15 from './about/about-references-random-15.jpg';
import aboutReferencesRandom16 from './about/about-references-random-16.jpg';
import aboutReferencesRandom17 from './about/about-references-random-17.jpg';
import aboutReferencesRandom18 from './about/about-references-random-18.jpg';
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
    /** Brand logos from Figma (_logo_carousel_*, 245x125 at 2x), the logo placed in the carousel window. */
    heroBrands: { cadillac: aboutHeroBrandCadillac, audi: aboutHeroBrandAudi, chevrolet: aboutHeroBrandChevrolet, honda: aboutHeroBrandHonda, acura: aboutHeroBrandAcura, astrazeneca: aboutHeroBrandAstrazeneca, whirlpool: aboutHeroBrandWhirlpool },
    /** References from Figma (My references images 427:6034, 400px squares): fixed go with the words, random rotate around them. */
    referencesFixed: [aboutReferencesFixed01, aboutReferencesFixed02, aboutReferencesFixed03],
    referencesRandom: [aboutReferencesRandom01, aboutReferencesRandom02, aboutReferencesRandom03, aboutReferencesRandom04, aboutReferencesRandom05, aboutReferencesRandom06, aboutReferencesRandom07, aboutReferencesRandom08, aboutReferencesRandom09, aboutReferencesRandom10, aboutReferencesRandom11, aboutReferencesRandom12, aboutReferencesRandom13, aboutReferencesRandom14, aboutReferencesRandom15, aboutReferencesRandom16, aboutReferencesRandom17, aboutReferencesRandom18],
  },
  lab: {},
} as const;
