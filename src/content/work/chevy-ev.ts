import { assets } from "@assets/index";
import type { CaseStudy } from "./types";

/**
 * Chevrolet EV Showroom. Copy and images from the live portfolio page (vinisampaio.com/chevy-ev),
 * up to its Projects section, in the same order. The two paragraphs the live summary runs together
 * are split with a blank line. The intro and menu Vimeo videos play (top, and last in Mockups); the
 * charger quiz appears as its still.
 */
const img = assets.workDetail.chevyEv;

export const chevyEv: CaseStudy = {
  slug: "chevy-ev",
  title: "Chevrolet EV Showroom",
  summary:
    "Chevrolet Showroom is a 2.0 version of a project designed for two different user groups: car dealers and their customers. Its goal is to serve as a support tool for dealers, helping them showcase and explain the EV universe of Chevrolet. This includes not only electric models but also the broader ecosystem and its associated benefits.\n\nMy role in this project involved creating the UI and making visual decisions, including mockups, prototypes, animations, microinteractions, managing the UI kit, and curating assets. Throughout this process, I collaborated closely with the UX designer and the development team.",
  meta: ["2022", "UI/UX", "Chevrolet"],
  card: {
    description:
      "A support tool for Chevrolet dealers to showcase the EV universe: the electric models, their ecosystem and its benefits.",
    image: img.card,
  },
  sections: [
    {
      type: "video",
      vimeoId: "912329837",
      title:
        "Showroom Chevrolet: pages of the EV site on mobile and desktop, laid out at an angle",
      ratio: "1920 / 800",
    },
    {
      type: "intro",
      intro: {
        title: "Information Architecture",
        body: "After conducting tests on the previous version of this project, the team realized the necessity for more detailed content and a platform that could evolve more flexibly. As a result, we had to rethink the site map to accommodate these requirements.",
      },
    },
    {
      type: "image",
      image: img.sitemap,
      spaceAbove: "xl",
      alt: "The new site map, its pages grouped in color coded branches",
    },
    {
      type: "intro",
      intro: {
        title: "Content Stacks",
        body: "As a transition from the discovery step to the design step, the team created content stacks to initiate brainstorming on the content of each page and support the construction of the wireframes.",
      },
    },
    {
      type: "image",
      image: img.contentStacks,
      alt: "Content stacks for the charging pages: introduction, charger types, home installation, incentives, the live charging tour, FAQs and feedback",
    },
    {
      type: "intro",
      intro: {
        title: "Wireframes",
        body: "With all the content stacks ready and approved by the client, the team expressed all the content in wireframes.",
      },
    },
    {
      type: "image",
      image: img.wireframes,
      alt: "Grey wireframes on desktop and mobile: charger types, the savings estimator, incentives and the vehicle quiz",
    },
    {
      type: "intro",
      intro: {
        title: "Mockups",
        body: "To conclude the Design step, I developed mockups with my team. I also created prototypes, and animations for client approval and to facilitate the handoff process. Additionally, I curated the images, selecting them from the GM images repository as the primary source.",
      },
    },
    {
      type: "image",
      image: img.quiz,
      alt: "The charger information quiz on desktop, tablet and mobile: which vehicle are you interested in?",
    },
    {
      type: "image",
      image: img.mockups,
      alt: "Mockups: the home charging page on desktop with the three charger types, and the incentives and savings estimator pages on mobile",
    },
    {
      type: "video",
      vimeoId: "912383316",
      ratio: "1920 / 796",
      title:
        "The home charging page on desktop, Drive with confidence, with its navigation menus open",
    },
  ],
};
