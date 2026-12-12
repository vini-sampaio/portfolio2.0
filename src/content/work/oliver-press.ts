import { assets } from "@assets/index";
import type { CaseStudy } from "./types";

/**
 * Oliver Press. Copy and images from the live portfolio page (vinisampaio.com/oliver-press), up to
 * its Projects section, in the same order. The page has no chapters: the summary, then images. The
 * Vimeo video plays at the top; the live page slices the home page (01 to 10) and the internal
 * pages (11 to 13): each set is joined into one image.
 */
const img = assets.workDetail.oliverPress;

export const oliverPress: CaseStudy = {
  slug: "oliver-press",
  title: "Oliver Press",
  summary:
    "This is an institutional website created for a Brazilian PR company that recently underwent a rebranding process, which I visually applied to this project. The main challenge was to build a harmonious design using a colorful brand palette. It was interesting to convey, through the design, that Oliver Press is a fun, diverse, and inclusive company.",
  meta: ["2020", "UI / UX / Prototype", "Personal Project"],
  card: {
    description:
      "An institutional website for a Brazilian PR company: a colorful rebrand turned into a fun, diverse and inclusive design.",
    image: img.card,
  },
  sections: [
    {
      type: "video",
      vimeoId: "682954283",
      ratio: "16 / 9",
      title:
        "The Oliver Press home page on desktop: a group of smiling women under the headline about diverse perspectives in communication",
    },
    {
      type: "images",
      spaceAbove: "xl",
      images: [
        {
          image: img.home,
          alt: "The full home page on desktop and mobile: the hero, who we are, services, leadership, clients, cases, blog, the contact form and the footer",
        },
        {
          image: img.internal,
          alt: "Internal pages on desktop and mobile, at an angle: the blog list and an article",
        },
      ],
    },
  ],
};
