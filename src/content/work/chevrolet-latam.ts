import { assets } from "@assets/index";
import type { CaseStudy } from "./types";

/**
 * Chevrolet Latin America. Copy and images from the live portfolio page
 * (vinisampaio.com/chevrolet-latam), up to its Projects section, in the same order. Paragraphs the
 * live page runs together are split with a blank line; its em dashes and spaced hyphens become
 * commas or parentheses. "Click here to check the Style Guide." is dropped: it links nowhere on the
 * live page. The Style Guide Vimeo video plays in a video section; the four country flags sit beside the Digital Retail
 * Platform text (Figma 588:1604); long mockups the live page slices
 * are joined into one image each.
 */
const img = assets.workDetail.chevroletLatam;

export const chevroletLatam: CaseStudy = {
  slug: "chevrolet-latam",
  title: "Chevrolet Latin America",
  summary:
    "Chevrolet is the client I've worked with the longest, for years. My team has implemented numerous important projects focused on chevrolet.com.br and CRM strategies. Over 2020 and 2021, as the UI lead on this account, I’ve dedicated my attention almost exclusively to the website, developing projects side by side with UX, UX writing, and planning professionals, an amazing team. Notable projects include the e-commerce platform, which we implemented on the global platform in several South American countries, and the DRP (Digital Retail Platform), which I’ve been closely involved with from the beginning in all phases.\n\nThe DRP project, first implemented in Brazil and then in Colombia, Chile, and Argentina, was an evolution of the website to adapt it to accommodate the new e-commerce. The web flow, texts, UI (which I led) and all other aspects were designed to enhance the user experience and improve e-commerce performance.",
  meta: ["2022", "UI/UX", "Chevrolet"],
  card: {
    description:
      "Chevrolet's Digital Retail Platform: one car page structure, designed for Brazil and adapted for Colombia, Chile and Argentina.",
    image: img.card,
  },
  sections: [
    {
      type: "image",
      image: img.cover,
      alt: "The Chevrolet Equinox car page on three phones",
    },
    {
      type: "intro",
      intro: {
        title: "Style Guide",
        body: "The Chevrolet website runs on a platform called Quantum, so there is a style guide used globally. Before starting the design for Brazil, we scanned the USA and Canada's websites, countries that are close to the client's headquarters and have the most updated components, in order to search what they've been doing and bring it to ours so that we could have more and better components available, expanding our possibilities. After this search, we updated our style guide and this has improved our process and results a lot.",
      },
    },
    {
      type: "video",
      vimeoId: "730609408",
      spaceAbove: "xl",
      title:
        "The Chevrolet style guide: its font families, colors and components",
      ratio: "16 / 9",
    },
    {
      type: "intro",
      intro: {
        title: "Digital Retail Platform",
        body: "With a strategy and Style guide developed, we tested a lot of possibilities in some wireframes to create a standard structure considering it would have to be adapted for each country and its different goals and needs. For this standardization, we set up some rules that have been applied on all car pages to improve the experience in different aspects.",
      },
      media: [
        { image: img.flags.brazil, alt: "Flag of Brazil" },
        { image: img.flags.argentina, alt: "Flag of Argentina" },
        { image: img.flags.colombia, alt: "Flag of Colombia" },
        { image: img.flags.chile, alt: "Flag of Chile" },
      ],
    },
    {
      type: "image",
      image: img.wireframes,
      spaceAbove: "xl",
      alt: "Wireframes of the standard car page: the nameplate banner, key attributes, a color picker and the other versions",
    },
    {
      type: "intro",
      intro: {
        title: "Mockups",
        body: "After deciding on structures that reach all of our strategic goals, the next and last step was to apply the UI in the final designs and contents.",
      },
    },
    {
      type: "images",
      spaceAbove: "xl",
      images: [
        {
          image: img.mockupsEquinox,
          alt: "The full Equinox 2022 page for Brazil on mobile and desktop, from the banner through design, technology, convenience, safety and performance to the footer, with notes on the decisions: a taller banner that invites scrolling, more car pictures as in the USA and Canada, and three content areas per feature with the rest in a modal",
        },
        {
          image: img.mockupsBrazilPerformance,
          alt: "Brazil: the S10 performance section on desktop and the Onix design section on mobile",
        },
        {
          image: img.mockupsBrazilSafety,
          alt: "Brazil: the Onix Plus safety section on mobile and desktop, with its five star Latin NCAP rating",
        },
        {
          image: img.mockupsColombia,
          alt: "Colombia: the Equinox RS home banner, the car lineup and the mobile home page",
        },
      ],
    },
  ],
};
