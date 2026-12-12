import { assets } from "@assets/index";
import type { CaseStudy } from "./types";

/**
 * Diageo The Bar. Copy and images from the live portfolio page (vinisampaio.com/the-bar), up to its
 * Projects section, in the same order. The page has no chapters: the summary, then images. Its two
 * Vimeo videos (navigation and menu) play at the top; long mockups the live page slices
 * are joined into one image each (mobile, desktop).
 */
const img = assets.workDetail.theBar;

export const theBar: CaseStudy = {
  slug: "the-bar",
  title: "Diageo The Bar",
  summary:
    "This liquor e-commerce was a concept project made as a proposal for Diageo in order to improve their brand experience and user experience, customized for different kinds of persona.",
  meta: ["2022", "UI / UX / Prototype", "Diageo"],
  card: {
    description:
      "A concept liquor e-commerce for Diageo, with the brand and shopping experience tailored to each kind of persona.",
    image: img.card,
  },
  sections: [
    {
      type: "video",
      vimeoId: "685217854",
      title:
        "The Bar home page on desktop: a Blue Friday offer on Johnnie Walker Blue Label, next to a glass of whisky",
      ratio: "1920 / 920",
    },
    {
      type: "video",
      vimeoId: "685854579",
      title: "The menu prototype on desktop, over the Blue Friday banner",
      ratio: "1920 / 896",
      spaceAbove: "xl",
    },
    {
      type: "images",
      spaceAbove: "xl",
      images: [
        {
          image: img.mobile,
          alt: "The mobile flow on six phones: the Blue Friday banner, a whisky product page, drinks by celebration mood, the bartender secrets, a Tom Collins recipe with a barbecue playlist and the Mojito Zacapa",
        },
        {
          image: img.desktop,
          alt: "The full desktop home page: the Blue Friday banner, the original brands carousel, drinks and recipes by celebration mood, campaign stories and videos, and the Diageo footer",
        },
        {
          image: img.palette,
          alt: "The palette: navy #2D3142, lavender grey #ABA9BF, light grey #EEF0F2, mint #D3F3EE, gold #B9975B and pink #DC2865",
        },
      ],
    },
  ],
};
