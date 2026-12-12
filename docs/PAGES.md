# Pages

Built page by page, section by section, desktop first then mobile. Each section is reviewed against Figma before the next starts.

Status: `todo` · `building` · `review` · `done`

## 1. Homepage `/`

Figma: Desktop-home `74:1202`, Mobile-home `133:263`

Sections live in `src/sections/home/`. The hero and skills share the blue stage (`StickyStage` in `src/components/`, which holds still while My work slides over it) and the signature curves (`HomeCurves`), which cross the section edges as in Figma. Section comparisons crop the full Figma page (`npm run figma:crop`) so the curves are included.

| Section | Figma (desktop / mobile) | Desktop | Mobile |
|---|---|---|---|
| Hero (proximity headline, eyes, scalable badge, curves; sets `--menu-start`) | 74:1203 / 133:264 | review | review |
| Skills, "The cards in my hand" (card throw) | 74:1226 / 133:265 + 133:266 | review | review |
| My work (staggered reveal) | 74:1248 / 133:267 | review | review |
| Footer (component in the layout) | 202:9625 / 202:9805 | done | done |

## 2. Work Detail template `/work/template`

Figma: Desktop-project `126:3931`, Mobile-project `126:4322`. FPO content, noindex. Duplicated into real case studies later (docs/CONTENT.md).

Sections, top to bottom (Figma): menu, `WorkHero`, full-width image, `WorkIntroSection`, `WorkContentBlocks` (3), image, `WorkContentBlocks` (2), image, `WorkIntroSection` (intro only), `WorkContentBlocks` (3, no eyebrow), `MyWork`, footer. Built in Phase 4 (status: review). Route `src/app/work/[slug]/page.tsx`, statically generated for every case study plus `template` (noindex, never listed). The page renders the study's `sections` in order with `WorkImage`, `WorkIntroSection` and `WorkContentBlocks`; Other Projects lists every other case study (the template shows three FPO cards). Compared with Figma: desktop 1920x7141 vs 7140, every section height equal; mobile 47 shorter (the My work card text, as in Phase 2).


### Case studies

| Study | Route | Source | Status |
|---|---|---|---|
| GM Live Experience | `/work/gm-live` | Live page vinisampaio.com/gm-live, up to its Projects section | review |
| Lix App | `/work/lix-app` | Live page vinisampaio.com/lix-app-new, up to its Projects section | review |
| Audi Vehicle Detail Page | `/work/audi` | Live page vinisampaio.com/audi, up to its Projects section | review |
| Chevrolet Latin America | `/work/chevrolet-latam` | Live page vinisampaio.com/chevrolet-latam, up to its Projects section | review |
| Diageo The Bar | `/work/the-bar` | Live page vinisampaio.com/the-bar, up to its Projects section | review |
| Chevrolet EV Showroom | `/work/chevy-ev` | Live page vinisampaio.com/chevy-ev, up to its Projects section | review |
| ChefTime | `/work/cheftime` | Live page vinisampaio.com/cheftime, up to its Projects section | review |
| Oliver Press | `/work/oliver-press` | Live page vinisampaio.com/oliver-press, up to its Projects section | review |

The homepage cards are the case studies, in `caseStudies` order (`src/content/work/index.ts`). Other Projects on a study shows the next three in that order, wrapping around.

## 3. About `/about`

Figma: Desktop-about `148:6090`, Mobile-about `165:995`. Sections live in `src/sections/about/`.

| Section | Figma (desktop / mobile) | Desktop | Mobile |
|---|---|---|---|
| Hero: "About me" and the statement with clock (real time), globe, brands gallery, cats | 148:6091 / 165:997 | review | review |
| Skills and experience: desktop blocks scroll beside a sticky Obsidian-style graph and slide over the hero; mobile pinned card | 415:5855 / 165:998 | review | review |
| Personal references: statement with images in the gaps, eight floating around it (desktop); worded differently on mobile | 152:7571 / 165:999 | review | review |
| Footer (component in the layout) | 208:2351 / 202:9745 | done | done |

## 4. Lab `/lab`

Later. Route reserved in `src/content/site.ts` (menu link hidden until it exists), `assets/lab/` ready.

## Other routes

| Route | Status |
|---|---|
| `/components` style guide | foundations done (Phase 1), components added in Phase 2 |
| `/components/preview` | page-width section demos at full width, noindex (Phase 2, batch 4) |
| 404 (`src/app/not-found.tsx`) | done: blue page, Display XXL 404 with the home hero eye as the 0 (follows the pointer), a short line and a Back to home button. No Figma frame yet. |
| sitemap, robots, OG images | Launch phase |
