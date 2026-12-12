import { assets } from "@assets/index";
import type { CaseStudy } from "./types";

/**
 * ChefTime. Copy and images from the live portfolio page (vinisampaio.com/cheftime), up to its
 * Projects section, in the same order. The Problem and The Solution sit side by side as two content
 * blocks (as on Lix). Fixed typos: "cook using then" (them), "outside the county" (country), "more
 * modern and taste" (tasty), "Pão de Açucar" (Açúcar). The Vimeo video plays at the top; long
 * mockups the live page slices are joined into one image each. The live page shows the footer
 * slice (08) twice, first where slices 05 and 06 would go: the duplicate is left out.
 */
const img = assets.workDetail.cheftime;

export const cheftime: CaseStudy = {
  slug: "cheftime",
  title: "ChefTime",
  summary:
    "Chef time is a company which offers amazing solutions for those who like practical food. Through it, you can order a ready-cooked meal to heat up or a box with all ingredients of a recipe that you can cook using them.",
  meta: ["2020", "UI / UX / Prototype", "Pão de Açúcar"],
  card: {
    description:
      "A new website for a food brand in the middle of a rebranding: blog, information source and e-commerce for meals and recipe boxes.",
    image: img.card,
  },
  sections: [
    {
      type: "video",
      vimeoId: "695262900",
      ratio: "1920 / 920",
      title:
        "The ChefTime home page on desktop: Real food for your all moments, over a plate of mushroom risotto",
    },
    {
      type: "blocks",
      columns: 2,
      blocks: [
        {
          title: "The Problem",
          body: "The company was passing through a rebranding. One of its most important platforms is its website, which had to be a blog, a source of information, and most important, an eCommerce, turning the brand into an important player in the food market field.",
        },
        {
          title: "The Solution",
          body: "To reach its goal, we had to do a deep desk research to analyze Brazilian players, check similar brands outside the country as a benchmark, create a new user flow considering that it's a website with diverse personas and goals, create a complete wireframe, and the most important, propose an entirely new design making that brand more modern and tasty.",
        },
      ],
    },
    {
      type: "images",
      images: [
        {
          image: img.userFlow,
          alt: "The user flow, drawn in orange lines on dark red",
        },
        {
          image: img.wireframes,
          alt: "Mobile wireframes: our contents, order right now, real food for your all moments, the signature menu and the gastronomic journey",
        },
        {
          image: img.styleGuide,
          alt: "The style guide: orange, dark red and greyscale palettes, three font families with their weights, and primary and secondary buttons",
        },
        {
          image: img.desktopHomeTop,
          alt: "The top of the desktop home page: Real food for your all moments over a mushroom risotto, what we do (to cook, just to warm up, ready to eat) and how to buy it",
        },
        {
          image: img.desktopHome,
          alt: "The end of the desktop home page: articles and recipes, the newsletter sign up and the footer",
        },
        {
          image: img.desktopPages,
          alt: "Desktop pages: the signature menu, the recipe box page with how it works and the plan simulator, and our contents with recipes, articles, videos and Instagram",
        },
        {
          image: img.mobile,
          alt: "The mobile site on phones: the home page from the hero to the footer, how it works, the menu of the week, the plan simulator, the cities we deliver to, the signature menu and our contents",
        },
      ],
    },
  ],
};
