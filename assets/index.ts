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
import aboutHeroBrandSanofi from './about/about-hero-brand-sanofi.png';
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
import workDetailGmLiveCover from './work-detail/gm-live/work-detail-gm-live-cover.jpg';
import workDetailGmLiveBrands from './work-detail/gm-live/work-detail-gm-live-brands.png';
import workDetailGmLiveLiveTour from './work-detail/gm-live/work-detail-gm-live-live-tour.png';
import workDetailGmLiveUserFlows from './work-detail/gm-live/work-detail-gm-live-user-flows.png';
import workDetailGmLiveFoundations from './work-detail/gm-live/work-detail-gm-live-foundations.png';
import workDetailGmLiveUiKits from './work-detail/gm-live/work-detail-gm-live-ui-kits.png';
import workDetailGmLiveMockupsCadillac from './work-detail/gm-live/work-detail-gm-live-mockups-cadillac.png';
import workDetailGmLiveMockupsChevrolet from './work-detail/gm-live/work-detail-gm-live-mockups-chevrolet.png';
import workDetailGmLiveMockupsGmc from './work-detail/gm-live/work-detail-gm-live-mockups-gmc.png';
import workDetailGmLiveMockupsBuick from './work-detail/gm-live/work-detail-gm-live-mockups-buick.png';
import workDetailGmLiveMockupsGmEnergy from './work-detail/gm-live/work-detail-gm-live-mockups-gm-energy.png';
import workDetailGmLiveClosedCaptions from './work-detail/gm-live/work-detail-gm-live-closed-captions.png';
import workDetailGmLiveCard from './work-detail/gm-live/work-detail-gm-live-card.jpg';
import workDetailLixAppCover from './work-detail/lix-app/work-detail-lix-app-cover.jpg';
import workDetailLixAppDiscovery from './work-detail/lix-app/work-detail-lix-app-discovery.png';
import workDetailLixAppTools from './work-detail/lix-app/work-detail-lix-app-tools.png';
import workDetailLixAppRoadmap from './work-detail/lix-app/work-detail-lix-app-roadmap.png';
import workDetailLixAppWireframe from './work-detail/lix-app/work-detail-lix-app-wireframe.png';
import workDetailLixAppOriginInFigma from './work-detail/lix-app/work-detail-lix-app-origin-in-figma.png';
import workDetailLixAppTokens from './work-detail/lix-app/work-detail-lix-app-tokens.png';
import workDetailLixAppGrowingInCode from './work-detail/lix-app/work-detail-lix-app-growing-in-code.png';
import workDetailLixAppFolderOrganization from './work-detail/lix-app/work-detail-lix-app-folder-organization.png';
import workDetailLixAppRules from './work-detail/lix-app/work-detail-lix-app-rules.png';
import workDetailLixAppDesigningInCode from './work-detail/lix-app/work-detail-lix-app-designing-in-code.png';
import workDetailLixAppTheNewLix from './work-detail/lix-app/work-detail-lix-app-the-new-lix.png';
import workDetailLixAppCard from './work-detail/lix-app/work-detail-lix-app-card.jpg';
import workDetailAudiCover from './work-detail/audi/work-detail-audi-cover.jpg';
import workDetailAudiPersonas from './work-detail/audi/work-detail-audi-personas.jpg';
import workDetailAudiBenchmark from './work-detail/audi/work-detail-audi-benchmark.jpg';
import workDetailAudiCardSorting from './work-detail/audi/work-detail-audi-card-sorting.jpg';
import workDetailAudiWireframes from './work-detail/audi/work-detail-audi-wireframes.jpg';
import workDetailAudiDesignSystem from './work-detail/audi/work-detail-audi-design-system.jpg';
import workDetailAudiUiDesktop from './work-detail/audi/work-detail-audi-ui-desktop.jpg';
import workDetailAudiUiMobile from './work-detail/audi/work-detail-audi-ui-mobile.jpg';
import workDetailAudiUiPage from './work-detail/audi/work-detail-audi-ui-page.jpg';
import workDetailAudiCard from './work-detail/audi/work-detail-audi-card.jpg';
import workDetailChevroletLatamCover from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-cover.jpg';
import workDetailChevroletLatamWireframes from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-wireframes.jpg';
import workDetailChevroletLatamMockupsEquinox from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-mockups-equinox.jpg';
import workDetailChevroletLatamMockupsBrazilPerformance from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-mockups-brazil-performance.png';
import workDetailChevroletLatamMockupsBrazilSafety from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-mockups-brazil-safety.png';
import workDetailChevroletLatamMockupsColombia from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-mockups-colombia.png';
import workDetailChevroletLatamCard from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-card.jpg';
import workDetailChevroletLatamFlagBrazil from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-flag-brazil.png';
import workDetailChevroletLatamFlagArgentina from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-flag-argentina.png';
import workDetailChevroletLatamFlagColombia from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-flag-colombia.png';
import workDetailChevroletLatamFlagChile from './work-detail/chevrolet-latam/work-detail-chevrolet-latam-flag-chile.png';
import workDetailTheBarCover from './work-detail/the-bar/work-detail-the-bar-cover.jpg';
import workDetailTheBarMenu from './work-detail/the-bar/work-detail-the-bar-menu.jpg';
import workDetailTheBarMobile from './work-detail/the-bar/work-detail-the-bar-mobile.jpg';
import workDetailTheBarDesktop from './work-detail/the-bar/work-detail-the-bar-desktop.jpg';
import workDetailTheBarPalette from './work-detail/the-bar/work-detail-the-bar-palette.jpg';
import workDetailTheBarCard from './work-detail/the-bar/work-detail-the-bar-card.jpg';
import workDetailChevyEvCover from './work-detail/chevy-ev/work-detail-chevy-ev-cover.jpg';
import workDetailChevyEvSitemap from './work-detail/chevy-ev/work-detail-chevy-ev-sitemap.jpg';
import workDetailChevyEvContentStacks from './work-detail/chevy-ev/work-detail-chevy-ev-content-stacks.jpg';
import workDetailChevyEvWireframes from './work-detail/chevy-ev/work-detail-chevy-ev-wireframes.jpg';
import workDetailChevyEvQuiz from './work-detail/chevy-ev/work-detail-chevy-ev-quiz.jpg';
import workDetailChevyEvMockups from './work-detail/chevy-ev/work-detail-chevy-ev-mockups.jpg';
import workDetailChevyEvCharging from './work-detail/chevy-ev/work-detail-chevy-ev-charging.jpg';
import workDetailChevyEvCard from './work-detail/chevy-ev/work-detail-chevy-ev-card.jpg';
import workDetailCheftimeCover from './work-detail/cheftime/work-detail-cheftime-cover.jpg';
import workDetailCheftimeUserFlow from './work-detail/cheftime/work-detail-cheftime-user-flow.png';
import workDetailCheftimeWireframes from './work-detail/cheftime/work-detail-cheftime-wireframes.jpg';
import workDetailCheftimeStyleGuide from './work-detail/cheftime/work-detail-cheftime-style-guide.jpg';
import workDetailCheftimeDesktopHome from './work-detail/cheftime/work-detail-cheftime-desktop-home.jpg';
import workDetailCheftimeDesktopPages from './work-detail/cheftime/work-detail-cheftime-desktop-pages.jpg';
import workDetailCheftimeMobile from './work-detail/cheftime/work-detail-cheftime-mobile.jpg';
import workDetailCheftimeCard from './work-detail/cheftime/work-detail-cheftime-card.jpg';
import workDetailOliverPressCover from './work-detail/oliver-press/work-detail-oliver-press-cover.jpg';
import workDetailOliverPressHome from './work-detail/oliver-press/work-detail-oliver-press-home.jpg';
import workDetailOliverPressInternal from './work-detail/oliver-press/work-detail-oliver-press-internal.jpg';
import workDetailOliverPressCard from './work-detail/oliver-press/work-detail-oliver-press-card.jpg';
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
    /** GM Live Experience case study, from the live portfolio page (vinisampaio.com/gm-live); cover is the still of its Vimeo video. */
    gmLive: {
      cover: workDetailGmLiveCover,
      brands: workDetailGmLiveBrands,
      liveTour: workDetailGmLiveLiveTour,
      userFlows: workDetailGmLiveUserFlows,
      foundations: workDetailGmLiveFoundations,
      uiKits: workDetailGmLiveUiKits,
      mockupsCadillac: workDetailGmLiveMockupsCadillac,
      mockupsChevrolet: workDetailGmLiveMockupsChevrolet,
      mockupsGmc: workDetailGmLiveMockupsGmc,
      mockupsBuick: workDetailGmLiveMockupsBuick,
      mockupsGmEnergy: workDetailGmLiveMockupsGmEnergy,
      closedCaptions: workDetailGmLiveClosedCaptions,
      /** Homepage and Other Projects card: a Cadillac live tour on a tablet in hand. */
      card: workDetailGmLiveCard,
    },
    /** Lix App case study, from the live portfolio page (vinisampaio.com/lix-app-new); cover is the still of its Vimeo video. */
    lixApp: {
      cover: workDetailLixAppCover,
      discovery: workDetailLixAppDiscovery,
      tools: workDetailLixAppTools,
      roadmap: workDetailLixAppRoadmap,
      wireframe: workDetailLixAppWireframe,
      originInFigma: workDetailLixAppOriginInFigma,
      tokens: workDetailLixAppTokens,
      growingInCode: workDetailLixAppGrowingInCode,
      folderOrganization: workDetailLixAppFolderOrganization,
      rules: workDetailLixAppRules,
      designingInCode: workDetailLixAppDesigningInCode,
      theNewLix: workDetailLixAppTheNewLix,
      /** Homepage and Other Projects card: the sign in screen on a phone in hand. */
      card: workDetailLixAppCard,
    },
    /** Audi Vehicle Detail Page case study, from the live portfolio page (vinisampaio.com/audi); cover, ui-desktop and ui-mobile are the stills of its Vimeo videos. */
    audi: {
      cover: workDetailAudiCover,
      personas: workDetailAudiPersonas,
      benchmark: workDetailAudiBenchmark,
      cardSorting: workDetailAudiCardSorting,
      wireframes: workDetailAudiWireframes,
      designSystem: workDetailAudiDesignSystem,
      uiDesktop: workDetailAudiUiDesktop,
      uiMobile: workDetailAudiUiMobile,
      uiPage: workDetailAudiUiPage,
      /** Homepage and Other Projects card: the Audi Q8 Vehicle Detail Page on a dark background. */
      card: workDetailAudiCard,
    },
    /** Chevrolet Latin America case study, from the live portfolio page (vinisampaio.com/chevrolet-latam); its Style Guide video plays from Vimeo. The live page slices long mockups: mockups-equinox joins slices 03 to 11, brazil-safety 13 and 14, colombia 15 and 16. */
    chevroletLatam: {
      cover: workDetailChevroletLatamCover,
      wireframes: workDetailChevroletLatamWireframes,
      mockupsEquinox: workDetailChevroletLatamMockupsEquinox,
      mockupsBrazilPerformance: workDetailChevroletLatamMockupsBrazilPerformance,
      mockupsBrazilSafety: workDetailChevroletLatamMockupsBrazilSafety,
      mockupsColombia: workDetailChevroletLatamMockupsColombia,
      /** Homepage and Other Projects card: the Bolt EV page on a phone, the car breaking out of the screen. */
      card: workDetailChevroletLatamCard,
      /** The four countries of the Digital Retail Platform (Figma 588:1604), 280 by 192. */
      flags: { brazil: workDetailChevroletLatamFlagBrazil, argentina: workDetailChevroletLatamFlagArgentina, colombia: workDetailChevroletLatamFlagColombia, chile: workDetailChevroletLatamFlagChile },
    },
    /** Diageo The Bar case study, from the live portfolio page (vinisampaio.com/the-bar); cover and menu are the stills of its Vimeo videos. The live page slices long mockups: mobile joins slices 01 and 02, desktop 03 to 07. */
    theBar: {
      cover: workDetailTheBarCover,
      menu: workDetailTheBarMenu,
      mobile: workDetailTheBarMobile,
      desktop: workDetailTheBarDesktop,
      palette: workDetailTheBarPalette,
      /** Homepage and Other Projects card: the Blue Friday banner with a Blue Label bottle breaking out of the page. */
      card: workDetailTheBarCard,
    },
    /** Chevrolet EV Showroom case study, from the live portfolio page (vinisampaio.com/chevy-ev); cover, quiz and charging are the stills of its Vimeo videos. */
    chevyEv: {
      cover: workDetailChevyEvCover,
      sitemap: workDetailChevyEvSitemap,
      contentStacks: workDetailChevyEvContentStacks,
      wireframes: workDetailChevyEvWireframes,
      quiz: workDetailChevyEvQuiz,
      mockups: workDetailChevyEvMockups,
      charging: workDetailChevyEvCharging,
      /** Homepage and Other Projects card: the home charging page on a phone, at an angle. */
      card: workDetailChevyEvCard,
    },
    /** ChefTime case study, from the live portfolio page (vinisampaio.com/cheftime); cover is the still of its Vimeo video. The live page slices long mockups: style-guide joins slices 03 and 04, desktop-home 07 and 08, desktop-pages 09 and 10, mobile 11 to 14. */
    cheftime: {
      cover: workDetailCheftimeCover,
      userFlow: workDetailCheftimeUserFlow,
      wireframes: workDetailCheftimeWireframes,
      styleGuide: workDetailCheftimeStyleGuide,
      desktopHome: workDetailCheftimeDesktopHome,
      desktopPages: workDetailCheftimeDesktopPages,
      mobile: workDetailCheftimeMobile,
      /** Homepage and Other Projects card: the Real Food hero on dark red, with risotto and mushrooms. */
      card: workDetailCheftimeCard,
    },
    /** Oliver Press case study, from the live portfolio page (vinisampaio.com/oliver-press); cover is the still of its Vimeo video. The live page slices long mockups: home joins slices 01 to 10, internal 11 to 13. */
    oliverPress: {
      cover: workDetailOliverPressCover,
      home: workDetailOliverPressHome,
      internal: workDetailOliverPressInternal,
      /** Homepage and Other Projects card: the home page framed by colorful brand shapes. */
      card: workDetailOliverPressCard,
    },
  },
  about: {
    /** Placeholder brand logo from the Figma About hero (cropped to the logo). */
    /** Brand logos from Figma (_logo_carousel_*, 245x125 at 2x), the logo placed in the carousel window. */
    heroBrands: { cadillac: aboutHeroBrandCadillac, audi: aboutHeroBrandAudi, chevrolet: aboutHeroBrandChevrolet, honda: aboutHeroBrandHonda, acura: aboutHeroBrandAcura, astrazeneca: aboutHeroBrandAstrazeneca, sanofi: aboutHeroBrandSanofi, whirlpool: aboutHeroBrandWhirlpool },
    /** References from Figma (My references images 427:6034, 400px squares): fixed go with the words, random rotate around them. */
    referencesFixed: [aboutReferencesFixed01, aboutReferencesFixed02, aboutReferencesFixed03],
    referencesRandom: [aboutReferencesRandom01, aboutReferencesRandom02, aboutReferencesRandom03, aboutReferencesRandom04, aboutReferencesRandom05, aboutReferencesRandom06, aboutReferencesRandom07, aboutReferencesRandom08, aboutReferencesRandom09, aboutReferencesRandom10, aboutReferencesRandom11, aboutReferencesRandom12, aboutReferencesRandom13, aboutReferencesRandom14, aboutReferencesRandom15, aboutReferencesRandom16, aboutReferencesRandom17, aboutReferencesRandom18],
  },
  lab: {},
} as const;
