import { assets } from '@assets/index';
import type { CaseStudy } from './types';

/**
 * Audi Vehicle Detail Page. Copy and images from the live portfolio page (vinisampaio.com/audi), up
 * to its Projects section, in the same order. Its three Vimeo videos appear as their stills (the
 * cover, and the desktop and mobile prototypes in UI). The em dashes in the summary become commas;
 * the two paragraphs the live page runs together in UI are split with a blank line.
 */
const img = assets.workDetail.audi;

export const audi: CaseStudy = {
  slug: 'audi',
  title: 'Audi Vehicle Detail Page',
  summary:
    'Based on research, the BIMM team identified several aspects that should be enhanced on the VDP (Vehicle Detail Page). It was found that users accessing these pages struggle to find certain car features and want to see more visual details and interact with them. Our challenge was to meet these user demands and create something more aligned with the brand identity, with a cleaner and more modern design, that would help highlight Audi against North American competitors.',
  meta: ['2022', 'UI / Prototype', 'Audi'],
  card: {
    description: 'A cleaner, more visual Vehicle Detail Page for Audi, built on research to help the brand stand out against North American competitors.',
    image: img.card,
  },
  mobileBleed: true,
  sections: [
    { type: 'video', vimeoId: '821259527', title: 'The Audi Q8 Vehicle Detail Page on desktop: the car on white, its key specs, the price and the purchase buttons', ratio: '1920 / 895' },
    {
      type: 'intro',
      intro: { title: 'Personas', body: 'Our work was guided by understanding user behaviors, goals, motivations, and pain points.' },
    },
    { type: 'image', image: img.personas, spaceAbove: 'xl', alt: 'Three personas, Christina the online shopper, Alice the deal finder and Erick the car fanatic, with their demographics and motivators' },
    {
      type: 'intro',
      intro: {
        title: 'Benchmark Analysis',
        body: 'The benchmark and competitor visual study was a critical aspect of UI/UX design. It allowed us to understand industry trends, evaluate best practices, and identify opportunities to differentiate Audi from competitors.',
      },
    },
    { type: 'image', image: img.benchmark, spaceAbove: 'xl', alt: 'Competitors Tesla, Porsche, Ferrari and BMW rated on design, features, price details, interaction and gallery, above the luxury brands used as reference' },
    {
      type: 'intro',
      intro: {
        title: 'Card Sorting',
        body: 'To achieve the best structure for the pages, we gathered many people involved in the project from different teams to collaboratively construct it through Card Sorting, a method used to organize website content into categories.',
      },
    },
    { type: 'image', image: img.cardSorting, spaceAbove: 'xl', alt: 'The card sorting board: content cards grouped under banner, description, packages, details, warranty, options and price detail' },
    {
      type: 'intro',
      intro: {
        title: 'Wireframes',
        body: "The last step before starting the UI phase was the wireframe construction. This stage was led by the UX team but created with the collaboration of all teams, especially Visual and UI designers, including myself. It was important to provide a visual representation of the website or application's layout and functionality.",
      },
    },
    { type: 'image', image: img.wireframes, spaceAbove: 'xl', alt: 'Grey wireframes of the Vehicle Detail Page on mobile and desktop: the vehicle, price, payment options and features and specs' },
    {
      type: 'intro',
      intro: {
        title: 'Design System',
        body: "The foundation of our entire UI work is the Audi Design System, which is a highly effective tool for achieving excellent results. This system accurately expresses the brand's identity and offers a wide range of components that can be used in various situations.",
      },
    },
    { type: 'image', image: img.designSystem, spaceAbove: 'xl', alt: 'Audi Design System components in light and dark: buttons, toggles, checkboxes, search fields and sliders' },
    {
      type: 'intro',
      intro: {
        title: 'UI',
        body: "After completing the construction process, we established a solid foundation for launching the UI process. This allowed us to create a result that not only caters to the most critical user needs but also expresses the brand's identity and sets it apart from competitors.\n\nIt's an exciting outcome that we're proud to present!",
      },
    },
    { type: 'image', image: img.uiDesktop, spaceAbove: 'xl', alt: 'The Audi A7 Sportback Vehicle Detail Page on desktop, with a 3D view of the car' },
    { type: 'image', image: img.uiMobile, spaceAbove: 'xl-desktop', alt: 'The Audi e-tron GT on mobile: the exterior gallery, the vehicle details and a full screen image' },
    { type: 'image', image: img.uiPage, spaceAbove: 'xl-desktop', alt: 'The full Vehicle Detail Page on desktop: the car and price, similar vehicles to compare, and a satisfaction survey' },
  ],
};
