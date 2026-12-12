import { assets } from '@assets/index';
import type { CaseStudy } from './types';

/**
 * GM Live Experience. Copy and images from the live portfolio page (vinisampaio.com/gm-live), up to
 * its Projects section, in the same order. Paragraphs the live page runs together are split with a
 * blank line. The appendix title uses a colon (no em dashes). The paragraph that introduces the
 * caption decisions joins the appendix text; the closing paragraph is an untitled block.
 */
const img = assets.workDetail.gmLive;

export const gmLive: CaseStudy = {
  slug: 'gm-live',
  title: 'GM Live Experience',
  summary:
    "My role in this project was to design all mockups and prototypes, and to manage the UI Kits across multiple brands. This work was grounded in an analysis of business goals and user needs, gathered through usability testing, for each brand within GM Live Experience, a live streaming tool that connects users with specialists to explore each brand's vehicle lineup in depth.",
  meta: ['2025', 'UI/UX / Design System / Prototype', 'General Motors'],
  card: {
    description: "General Motors' virtual showroom: brand specialists guide customers through every model over live video and chat.",
    image: img.card,
  },
  mobileBleed: true,
  sections: [
    { type: 'video', vimeoId: '1174934539', title: 'GM Live Experience: a live tour on desktop', ratio: '16 / 9' },
    {
      type: 'intro',
      intro: {
        title: 'The GM Live Experience',
        body: "GM Live Experience is General Motors' virtual showroom, where brand specialists (Chevrolet, Cadillac, Buick, GMC, and GM Energy) guide customers through each model in the automaker's portfolio. Users can interact with specialists through live video and chat, asking questions and receiving answers in real time. The experience is designed to deepen the user's connection with the brand and nurture them into a potential car buyer.",
      },
    },
    { type: 'image', image: img.brands, spaceAbove: 'xl', alt: 'The five brands: Chevrolet, Cadillac, GMC, Buick and GM Energy' },
    { type: 'image', image: img.liveTour, alt: 'A customer on a tablet watching a live EV tour, connected to the specialist presenting the vehicle in the showroom' },
    {
      type: 'intro',
      intro: {
        title: 'User Flows',
        body: 'The entire user experience was built around a detailed user flow that supported multiple entry points: direct access, scheduled sessions, and email invitations, each generating its own set of paths and edge cases. The flow grew even more complex at the end of the experience, where the approach shifts: users are guided into a shopping funnel and moved toward closer, more targeted communication with the brand.',
      },
    },
    { type: 'image', image: img.userFlows, spaceAbove: 'xl', alt: 'Part of the user flow: reservation emails, modifying and cancelling a reservation, and the cancel survey' },
    {
      type: 'intro',
      intro: {
        title: 'Design System',
        body: "The GM Live Experience pages existed as separate websites and iframes embedded within each brand's .ca websites, and the design systems for these two products were entirely disconnected. One of my most important contributions during this period was creating and managing the UI Kits used by our internal team. Before this work, design components were broadly inconsistent, and collaboration with developers and the .ca teams involved significant friction.\n\nI began by implementing UI Kits that reflected the visual foundations and components already established on each brand's .ca website, then layered in the exclusive GM Live Experience components built specifically for our product. I also monitored updates to the .ca Design Systems on an ongoing basis to keep our kits in sync.\n\nSince the brands shared many foundational styles, I created a shared variables file covering colors, font sizes, spacing, and corner radii. Each brand's UI Kit was then linked to this foundation file, ensuring all components were built consistently from the same shared base.",
      },
    },
    {
      type: 'images',
      bleed: true,
      spaceAbove: 'xl',
      images: [
        { image: img.foundations, alt: 'Shared variables: primitive values and semantic token names mapped to each brand' },
        { image: img.uiKits, alt: 'Pages from the brand UI Kits: typography, iconography, text fields, buttons and the EV savings estimator' },
      ],
    },
    {
      type: 'intro',
      intro: {
        title: 'Mockups',
        body: 'The complexity of the user flow required producing a large volume of mockups, each adapted to the specific business goals and user characteristics of individual brands. I also supported the UX research team by building prototypes used in usability testing sessions.',
      },
    },
    { type: 'image', image: img.mockupsCadillac, spaceAbove: 'xl', alt: 'Cadillac Live mockups on desktop and mobile' },
    { type: 'image', image: img.mockupsChevrolet, alt: 'Chevrolet Live mockups on desktop and mobile' },
    { type: 'image', image: img.mockupsGmc, alt: 'GMC Live mockups on desktop and mobile' },
    { type: 'image', image: img.mockupsBuick, alt: 'Buick Live mockups on desktop and mobile' },
    { type: 'image', image: img.mockupsGmEnergy, alt: 'GM Energy EV Live mockups on desktop and mobile' },
    {
      type: 'intro',
      intro: {
        title: 'Appendix: Implementing Closed Captions',
        body: 'Toward the end of my time on GM Live Experience, the team took on an additional challenge: integrating closed captions into the platform. Given that the product already served users across multiple brands with distinct visual guidelines, this feature added a meaningful layer of accessibility to the live streaming experience.\n\nThe project introduced a set of constraints unlike anything in our typical design workflow. Captions had to be generated in real time, with a high standard of accuracy to avoid potential legal issues from misspelled words, and adapted to the desktop viewport across all GM brands.\n\nOur process began with a benchmark of leading video conferencing platforms like Microsoft Teams, Google Meet, and Zoom, followed by in-depth desk research focused on accessibility best practices. The key design decisions that came out of this work were:',
      },
    },
    { type: 'image', image: img.closedCaptions, spaceAbove: 'xl', alt: 'A live tour with closed captions on: two centred lines on a dark background above the controls' },
    {
      type: 'blocks',
      columns: 3,
      blocks: [
        { title: 'Character count and layout', body: 'We targeted around 60 characters per caption block, split across two lines of slightly different lengths to make scanning and line-skipping feel natural.' },
        { title: 'Justification', body: 'With a single specialist as the speaker, we opted for centered text, which creates a more fluid reading rhythm between lines.' },
        {
          title: 'Typography',
          body: "Non-serif typefaces were prioritized for screen readability. When a brand's visual guidelines didn't meet this requirement, we defaulted to Arial or Helvetica, placing user needs above brand aesthetics.",
        },
        { title: 'Font size', body: 'Caption text should not exceed 8% of the screen height. For our desktop viewport, this translated to 18px as the optimal size.' },
        {
          title: 'Color and contrast',
          body: 'We used a fully black background at 85% opacity with off-white text, ensuring a strong contrast ratio even when overlapping light surfaces, and remaining accessible for users with color blindness or dyslexia.',
        },
        { title: 'Customization', body: "We included a text size adjustment tool, recognizing that a single default setting cannot meet every user's needs." },
      ],
    },
    {
      type: 'blocks',
      columns: 1,
      blocks: [
        {
          body: 'This project reinforced that accessibility decisions made for a specific feature often carry principles that strengthen the entire product. The full breakdown of our research and design process is available in the original article on Medium:',
          link: { label: 'Implementing Closed Captions', href: 'https://medium.com/@vinisampaio/implementing-closed-captions-8fc8fd489d65', variant: 'primary' },
        },
      ],
    },
  ],
};
