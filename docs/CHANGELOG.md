# Changelog

## 2026-12-09

- Favicon: the hero eye on the blue (Figma Favicon page, component 624:1242, an instance of _home_eye on Background/background-secondary). src/app/icon.svg (modern browsers), favicon.ico (32px, legacy) and apple-icon.png (180px, iOS home screen); Next adds the tags.
- Footer: LinkedIn links to https://www.linkedin.com/in/vinicius-sampaio (no trailing slash).
- About skills section: every block shows its number (01/04 to 04/04) above the title, as in Figma 415:5869: H5 in titles-primary, gap/xs to the title, on desktop and mobile.
- Menu links (Work, About): the label is optically centred in its pill: 1px less padding above, 1px more below (the pill stays 40 tall). The ink was centred, but the lowercase mass sat low, so the top looked roomier.
- Mobile About references: more space under "experiences" (bottom padding scale/64 to scale/128, about 96 clear once the footer rises over it).
- About references (desktop): the first line follows Figma 152:7572: no leading spaces before "my", two trailing spaces after "references", so it starts at the left edge instead of sitting off to the right.
- About references section: rounded top corners (radius/xl), rising radius/xl over the skills section; the skills section gets radius/xl of room at the bottom (white on mobile) and its graph stops above the curve, so no node is covered.
- About skills section (the graph): rounded top corners (radius/xl) over the hero, like Home My work and the footer. On mobile the section clips the pinned card, so the corners scroll away instead of staying at the top of the screen.
- Footer: rounded top corners (radius/xl) on every page, like Home My work; it rises radius/xl over the section above, so the corners show that section's color.
- Home My work: the top corners are rounded (radius/xl, Figma 74:1248 and 133:267), so the section curves over the blue stage as it slides up.
- Home skills statement: real copy replaces the placeholder: "Over a decade crafting digital products for global brands, with an eye for visual detail and the skills to ship in code."
- 404: no menu, on desktop and mobile (the site header hides while the page shows; Back to home is the way out).
- Mobile 404: the 404 is larger (scale/120, about 290 wide).
- New 404 page: on blue, a Display XXL 404 whose 0 is the home hero eye (composition/not-found tokens, in em), the line "This page doesn’t exist, or it moved." and a Back to home button. Copy in site.notFound.
- Fix: the skill card dots showed on desktop under the hero (CarouselDots' own display won over the hide). Now mobile only.
- Mobile Audi: no space between the three UI images (desktop keeps XL). Image sections take spaceAbove: 'xl-desktop'.
- Mobile: Audi, Chevrolet Latin America, The Bar, Chevrolet EV Showroom, ChefTime and Oliver Press images span the page with square corners too (mobileBleed), image groups included. Every case study now uses it.
- Mobile: work videos have smaller corners (radius/md, 16) on every case study.
- Mobile Lix: every image spans the page with square corners (mobileBleed).
- Other Projects (every case study): the dots under the cards are buttons too, named by their project, that bring the card into view, as on the home skills. MyWork takes dotLabels and dotsLabel.
- Mobile GM Live: every image spans the page with square corners. Case studies take `mobileBleed` (sets data-mobile-bleed on <main>; WorkImage drops the gutter and radius on mobile).
- Mobile About: the references section follows desktop: the intro line, the same wording ("my references are products of my experiences"), white on blue, in Display M with mobile line breaks and four images.
- Project cards (home My work and Other Projects on case studies): the button reads "See <project title>" (was the placeholder "More About Me"), and that label is also the card link's accessible name, so what you see is what a screen reader or voice control hears (WCAG 2.5.3).
- Mobile home: the paragraph above More About Me is removed, as on desktop.
- Mobile home: the skill card dots are buttons (named by their card, aria-current on the active one, 24px targets, so the dots sit 16 apart) that scroll their card into view. CarouselDots takes optional onSelect, labels and label; without them it stays decorative (My work). The swipe row has more room on top, so the tilted cards are no longer clipped.
- Mobile home: the skill cards sit level (even-card drop 72 to 0) and the dots move up under them, 16 below the row.
- Fix: the home skill cards restack when you come Back from a case study (Next keeps the page alive with cacheComponents, so the thrown state used to stay). A reload opens at the top through `homeScrollScript` in <head> (scroll restoration off on the home page), not by scrolling up after load. The loading screen now blocks wheel and touch scrolling while it shows.
- Mobile home: the skill cards swipe row has position dots under it (CarouselDots, white, as in My work on About), following the card in view. The row no longer pulls the next content up, so the dots clear the lowest card.
- Mobile home: the right curve moves down (top 314.9 to 620 frame px) so it no longer overlaps the hero headline.
- Meta: GM Live is UI/UX / Design System / Prototype, Lix UI/UX / Design Engineer, Chevrolet EV Showroom UI/UX / Prototype.
- Home skill cards: Visual Design shows the eye and UX/UI the linked blocks, exported from Figma (126:1867, 126:1872) upright, at their Figma widths. The kettle artwork is removed.
- The home always opens at the top (no scroll restored on reload or Back, unless the URL has a #section), and the skill cards wait for the loading screen to go before they can be thrown, so the throw is seen on every load. Loading sets html[data-loaded] and fires `site:loaded` when it goes.
- Oliver Press's images below the video form one group with XL space above: revealed together, joined with only the outer corners rounded.
- Oliver Press plays its prototype Vimeo video (682954283) instead of the cover still, which is deleted.
- ChefTime: the top of the desktop home page (`work-detail-cheftime-desktop-home-top.jpg`) joins the image group, above the end of the home page.
- ChefTime's six images below The Problem and The Solution form one group: revealed together, joined with only the outer corners rounded.
- ChefTime plays its home page Vimeo video (695262900) instead of the cover still, which is deleted.
- Chevrolet EV Showroom's last image is its menu Vimeo video (912383316); the charging still is deleted.
- XL space under Chevrolet EV Showroom's Information Architecture text.
- Chevrolet EV Showroom plays its intro Vimeo video (912329837) instead of the cover still, which is deleted.
- The Bar's three images below the videos (mobile, desktop, palette) form one group: revealed together, joined with only the outer corners rounded.
- The Bar plays its two Vimeo videos (685217854 navigation, 685854579 menu) instead of the stills, with XL space between them and below the second. The stills are deleted.
- Chevrolet's four Mockups images form one group: revealed together, stacked with no gap and rounded only on the outer corners so they read as one image. Inset image groups now join this way.
- Intro sections take optional `media`: small images beside the text in one row (Figma 588:1615), up to 140 wide (`--work-media-item-width`), stacked under it on mobile. Chevrolet's Digital Retail Platform shows the flags of Brazil, Argentina, Colombia and Chile (Figma 588:1604).
- Video sections take `spaceAbove` too. XL space under Chevrolet's Style Guide, Digital Retail Platform and Mockups text.
- Chevrolet's Style Guide chapter plays its Vimeo video (730609408) instead of the still.
- Fix: scroll reveals now trigger when an element's top is 20% up the screen, not when 20% of the element is visible. Images taller than five screens (Chevrolet's Equinox mockups) never appeared, leaving a huge gap under Mockups.
- Audi opens with its intro video (Vimeo 821259527, 1920 by 895) instead of the cover still.
- XL space under the text of each Audi chapter (Personas, Benchmark Analysis, Card Sorting, Wireframes, Design System, UI). The three UI images are also XL apart.
- Lix's Components preview page link is a secondary button.
- XL space under Lix's Designing in code text.
- Content blocks side by side now align to the top of their row instead of centring vertically.
- New WorkCallout (Figma how-i-used-ai 583:1584) and `callout` section: an outlined card, H3 title and Body M side by side on desktop, stacked on mobile. Lix's three How I used AI notes use it.
- Links in chapter intros also hug their label on desktop. Lix's Try the app link in The new Lix is primary, with XL space under it.
- Lix opens with its Vimeo video (1249150181) instead of the cover still, in the same video section as GM Live.
- Case study links take an optional Button `variant`; in content blocks the link hugs its label on desktop. GM Live's Medium link is primary.
- The case study video is 80% of the screen wide on desktop, centred (`--work-video-width`); mobile keeps the full frame.
- New `video` section (WorkVideo): a Vimeo player in the image frame, muted autoplay loop with controls, click to play under reduced motion. GM Live opens with its video (Vimeo 1174934539) instead of the cover still.
- New `images` section (WorkImageGroup): images that appear together on scroll, optionally `bleed` (full page width, square corners). GM Live's foundations and UI kits images use it.
- Image sections take an optional `spaceAbove: 'xl'` (inset/xl above the image); On GM Live it sits under the text of The GM Live Experience, User Flows, Design System, Mockups and the Appendix.
- Every other card (GM Live, Audi, Chevrolet, The Bar, Chevy EV, ChefTime, Oliver Press) now uses its own square image, `work-detail-<slug>-card.jpg`, registered as `workDetail.<study>.card`.
- Lix card (homepage and Other Projects) now uses its own image, the sign in screen on a phone in hand (`workDetail.lixApp.card`).

## 2026-12-07

### Work: The Bar, Chevrolet EV Showroom, ChefTime, Oliver Press
- `/work/the-bar`, `/work/chevy-ev`, `/work/cheftime` and `/work/oliver-press` from the live pages up to their Projects sections. Content in `src/content/work/`, assets in `assets/work-detail/<slug>/`. Vimeo videos appear as their stills; mockups the live pages slice are joined into one image each.
- The homepage cards now come straight from `caseStudies` (eight studies, no placeholders left).
- Other Projects shows three cards, as in Figma: the next three studies in homepage order, wrapping around (it listed every other study before).
- Tests: the four pages, the card order, Other Projects per study; axe and console on the new routes.

### Work: Audi and Chevrolet Latin America
- `/work/audi` (Audi Vehicle Detail Page) and `/work/chevrolet-latam` (Chevrolet Latin America) from the live pages (vinisampaio.com/audi, /chevrolet-latam) up to their Projects sections. Content `src/content/work/audi.ts`, `chevrolet-latam.ts`; assets `assets/work-detail/audi/` (6 images, 3 Vimeo stills) and `assets/work-detail/chevrolet-latam/` (7 images, the Vimeo still among them; the live page's sliced mockups joined into one image per page).
- Homepage cards: GM Live Experience, Lix App, Audi, Chevrolet Latin America, then the two remaining placeholders. Other Projects lists the three other studies.
- Tests: both pages' content and cards; axe and console on both routes.

### Work: GM Live Experience
- `/work/gm-live` from the live page (vinisampaio.com/gm-live) up to its Projects section: copy, 11 images, the Vimeo still as cover, the Medium link. Content `src/content/work/gm-live.ts`, assets `assets/work-detail/gm-live/`.
- The first homepage card is GM Live Experience; Lix App stays second. Each study lists the other in Other Projects.
- Content blocks can be untitled (the closing paragraph with its link).
- Tests: GM page content, link and card; axe and console on `/work/gm-live`.

### Loading screen
- `Loading` (Figma 500:6458), in the root layout: on the first visit of a browser session a blue screen with the homepage curves, the cursor-following eye and a percentage covers the site while it loads. The count follows the real progress (fonts, eager images, the load event) and takes at least 1.2s; at 100% the page transition covers it, it is removed, and the panel reveals the site. Scrolling is locked meanwhile. Reloads and later pages in the session skip it (an inline script marks `<html data-loaded>` before the first paint); without JavaScript it never shows.
- `PageTransition` exposes `playPageTransition(underneath)` (used by link clicks and the loading screen).
- Tokens: `composition.loading` (eye-width, gap), `motion.loading` (min-duration, follow), `z-index.loading` (150, between the menu and the transition panel).
- Tests run with the loading screen off (`site-loading-off` in localStorage, playwright.config.ts); `tests/loading.spec.ts` checks a real first visit and a reload.

### About topics: more space above and below
- Desktop padding above the first topic and below the last 304 to 400 (`about-topics.blocks-padding`, `scale/400`).

### About brands gallery
- Sanofi logo added (Figma 495:6154): eight logos, in the Figma order (row by row): Cadillac, AstraZeneca, Honda, Audi, Whirlpool, Acura, Chevrolet, Sanofi.
- A logo every 2s (`motion.carousel.interval` 3000 to 2000).
- Fixed: a dot to the left of the current logo now slides from the left (the old logo leaves right); a dot to the right and the auto-advance slide from the right. The waiting logos move to the entry side one frame before the slide.

### About graph: real words
- Graph words from Figma 495:6153: hubs Experience, Design, Process, Toolkit with their words; personal words loose (pairs Brazil and Portuguese, Canada and English, Running and Marathon; Cooking alone at the edge); the cross-links from the notes (Honda and Design systems, Figma plugin and Figma MCP to Design engineering, Claude to AI workflows to Research, Lix to Design systems and Brazil, Supabase and Staging review, Obsidian and Reading as the bridge to personal life). "Design systems" and "Lix" added so those links exist.
- `SkillsGraph`: words start near their hub (hubs around the centre, loose words outside) so 56 words settle into clusters, and forces scale with the room per word, so the phone graph packs tighter.

### About topics: real copy, four topics
- The topic blocks take the Figma copy (415:5876): Work experience, What I do, How I work, Skills and tools. A fourth hub ("Sed do", placeholder) joins the graph, built from four of the loose words, so every topic still highlights its word.

### About hero: "10+ years"
- The statement reads "10+ years designing" (Figma 307:5562). Desktop clock moved to follow the wider "10+" (`about.clock-x` desktop 0.445em to 0.498em), within 1px of Figma relative to the text. The Figma mobile frame still reads "+10"; the site uses "10+" on both (one statement).

## 2026-12-06

### Work: Lix App, the first case study
- `/work/lix-app` built from the template with the copy and the 11 images of the live page (vinisampaio.com/lix-app-new) up to its Projects section, in the same order; the cover is the still of its Vimeo video. Content `src/content/work/lix-app.ts`, assets `assets/work-detail/lix-app/`.
- The second homepage card is Lix App (title, description, image) and leads to it. The template's Other Projects now lists the real studies.
- `WorkLink` (new): optional "Try the app" style links on the hero, intro blocks and content blocks; paragraphs split by blank lines.
- `/work/[slug]`: `export const instant = false` (Next 16.3 insight about reading params outside Suspense).
- Tests: Lix page content order, links, homepage card; axe and console on `/work/lix-app`.

### About references: longer stays
- Each rotating image now stays 3.6 to 8s (was 1.8 to 4s): `motion.references.stay-min` 3600, `stay-max` 8000.

### About references: real images
- The 21 images from Figma (My references images 427:6034) replace the FPO ones: `fixed-01` to `03` sit in the statement after "my", "products" and "of" and stay still; the eight scattered spots rotate through `random-01` to `18`.
- Rotation (review): each spot shows a random image that is not on screen for 1.8 to 4s (pop out included, never more than 4s), pops it out, waits 0.3 to 1.4s and shows another. Spots run independently and only while the statement is in view. Reduced motion: no rotation, no floating. Tokens `motion.references` (stay-min, stay-max, gap-min, gap-max); `popIn` gets an `exit`.
- Mobile: the three fixed images plus `random-01` for the fourth spot (Figma has three fixed).

### Work link landing
- The Work link (`/#work`) now lands with the My work title 16px (`gap/md`) under the menu instead of the section's top edge, so the top padding scrolls away (`scroll-margin-top` on the section).

### Menu on About
- Fixed: arriving at About from the homepage (or with back/forward) left the menu at the homepage start (268px down). Next keeps the page you left in the DOM (hidden), so the homepage rule that sets `--menu-start` still matched; it now only matches a visible page.

### Page transition
- `PageTransition` (root layout): on internal link clicks a black panel slides up from the bottom and covers the screen (600ms, ease.cover), the next page renders under it, then the panel slides up and off (1300ms, ease.uncover), after marimba.design (only the solid panel). Same-page anchors, new tabs, downloads, external links, modified clicks and back/forward are untouched. Reduced motion: a 200ms fade.
- Tokens: `motion.page-transition` (cover, uncover, fade), `ease.cover`, `ease.uncover`.
- Tests: cover, swap and reveal; external links skip it; reduced motion fades.

### Home skills: throw delay
- The cards wait 0.5s after the table is reached before they are thrown (`skills.throw-delay`).

### About hero: "+10 years"
- The statement reads "+10 years designing" (Figma). The clock slot keeps its width; the clock moved to sit where Figma has it relative to the text (`about.clock-x` 0.445em desktop, 0.472em mobile; `clock-y` 0.469em, 0.440em), measured against the Figma render to within 1.5px.

### Menu: new Figma styles (190:7729)
- Fixed the glitch when switching between default and compact: the outgoing name (or eye) was lifted out of the layout and jumped outside the pill. Both are now always rendered and crossfade in place, clipped to the link.
- Stroke 2px to 1px (`scale/1`, paddings follow).
- "Vini Sampaio" in Typography/Label on desktop too (was H6).
- Compact eye sized by width: 48px desktop, 40px mobile.
- Page buttons in Label S on mobile.
- Even 4px around the hover pill (review): compact menu right padding 0 to 4px; mobile page buttons 40 tall (12px vertical padding). Figma component updated to match.

### Footer
- Resume hidden for now (`enabled: false` in `site.contact.links`).
- The email is plain text, not a mailto link; Copy email copies it.
- Copy email uses the `content_copy` icon (check while confirming).
- LinkedIn (linkedin.com/in/vinicius-sampaio) and Instagram (instagram.com/viniplayground) are the real links, open in a new tab and show the `arrow_outward` icon; their accessible name adds "opens in a new tab". Resume keeps the chevron.
- Icons added: `content_copy`, `arrow_outward`.

### About topics: the graph stirs on each topic change
- Every topic change gives the graph nodes a small random push and reheats the layout (`motion.graph.topic-nudge` 6, `topic-alpha` 0.2), so it drifts and resettles like the load, but subtler. Reduced motion: still.

### About topics: more space between blocks
- Desktop gap between the topic text blocks 304 to 400 (`about-topics.blocks-gap`, `scale/400`).

### About hero: more space after "supervising"
- Desktop bottom padding of the hero 304 to 440 (`about.bottom`, `scale/440`).

### About topics: new desktop layout (Figma 415:5855)
- Desktop: a full-width white section that slides up over the hero (like My work on the homepage). The three topic blocks scroll in a column on the left; the graph sticks on the right. The block crossing the middle of the screen is the current topic: its hub grows and its word turns blue. No dots on desktop. Mobile keeps the pinned card.
- The references section has its own background above the held hero, so the hero no longer shows through behind it.
- Non-selected graph words from Figma 417:5882: 8px #BBB dot (neutral/1100) and a 12/16 Light grey word; the highlighted word is unchanged (active-scale back to 3 for its 24px dot).
- Graph styles from Figma 417:5877: 16px grey dots with Body S grey words, the current topic's word highlighted with a 24px blue dot and a Body L dark word, 1px light grey links. Tokens `about-topics` word-color, dot-color, link-color; active-scale 3 to 1.5; `hub-scale` and `opacity.graph-link` removed.
- The graph (and d3-force) loads only when its area scrolls into view (`next/dynamic`, no SSR, IntersectionObserver) and starts 1s later (`motion.graph.start-delay`).
- `HomeStage` moved to `src/components/StickyStage` (shared by the homepage and About).
- Tokens: `about-topics` blocks-width, blocks-gap, blocks-padding, graph-x, graph-width, graph-offset.
- Tests: desktop blocks and sticky graph, highlight, overlap over the hero; mobile pinned card.

### About hero: proximity letters
- "10 years", "Global Brands" and "2 cats supervising" react to the pointer like the homepage headline (`ProximityText`, flag `proximity` on a line in `about.hero.lines`). "designing" too. Each word group is its own ProximityText so the brands gallery stays outside the aria-hidden wrapper.

### About topics: slower vertical text transition
- Topic text slides vertically inside the white card, one at a time: the current topic slides out past the card edge with the scroll direction (600ms), then the next slides in from the other edge (600ms). No fade.

### About hero: clock second hand
- Second hand from Figma, turning once a minute at the viewer's real seconds, on the same pivot as the hour and minute hands. Token `motion.clock.second-turn` (`--clock-second-turn`).

### About hero: real brand logos
- Logos sit 8px lower in the card (`about.brand-logo-top` 46.4%, review).
- Brands gallery uses the seven logos from Figma (`_logo_carousel_*`): Cadillac, Audi, Chevrolet, Honda, Acura, AstraZeneca, Whirlpool. FPO logo removed.
- Transition: logos slide sideways inside the card (out to the left, in from the right) instead of crossfading.
- Token `about.brand-logo-top` retuned for the 245x125 logo window; `brand-logo-width` removed.

### Phase 5: About personal references
- `AboutReferences`: desktop intro and Display XL statement with three images in the gaps between the words and eight scattered around it; mobile Display M statement in blue on white with four images. Every image pops in one by one; only the scattered ones float.
- Tokens: `composition.about-refs` (slots, image size, float positions in em of the statement, mobile line height), `motion.float` (`--float-distance`, `--float-duration`), `ease.in-out`, `stagger.slow`.
- Motion preset `popIn`.
- FPO references images (inline, float, mobile) in `assets/about/`, registered in `assets/index.ts`.
- `figma:compare --wait <ms>` for sections whose reveal takes longer than the default.
- Tests: desktop images and floating, mobile statement and background, reduced motion stops the floating.

## 2026-12-05

### Phase 5: About skills and experience
- `AboutTopics`: pinned scroll carousel of topics with vertical dots, tied to `SkillsGraph`, an Obsidian-style force graph (hover highlight, drag, hub grows for the current topic). d3-force added.
- Tokens: `composition.about-topics`, `motion.graph`, `opacity.dimmed` and `opacity.graph-link`.
- Placeholder topics and graph in `about.topics`.
- Tests: topics follow the scroll, dots jump, hover highlights, drag moves a node.

### Phase 5: About hero
- `/about` with `AboutHero`: "About me" and the Display XXL statement with the real-time clock, globe, brands gallery (auto and dots) and cats in em slots.
- Figma: new Typography/Display XXL style and `display-xxl/*` variables, applied to the About statement.
- Tokens: `composition.about`, `motion.clock`, `motion.carousel`; generator handles XXL style names.
- Content `src/content/about.ts`; FPO brand logo.
- Tests: h1 and statement, clock at the current time, gallery dots and auto-advance; axe and console checks on /about.

### Home skills: card illustrations
- Design System (components) and Design Engineer (code brackets) artwork from Figma, upright so they turn with the cards.

### Phase 4: work images appear on scroll (review)
- Work detail images after the first rise and fade in as they scroll into view.

### Phase 4: Work Detail template
- `/work/[slug]` with the case study model (`src/content/work/types.ts`) and `_template.ts` (Figma copy, FPO) at `/work/template`, noindex.
- `WorkImage` (`src/sections/work/`), FPO gallery image.
- Docs: how to duplicate the template into a case study (CONTENT.md).
- Tests: section order, noindex and 404, image inset and proportions, homepage cards link to the template; axe and console checks on the page.

### Phase 3: My work overlaps the stage (review)
- `HomeStage`: the blue stage holds once its end reaches the bottom of the screen and My work slides over it.
- Test: stage bottom stays at the screen bottom while My work scrolls up.

### Phase 3: skills cards closer, tilt (review)
- Desktop cards moved toward the centre without overlapping (composition tokens updated).
- Cards tilt toward the mouse (`TiltCard`, `motion.tilt` tokens).
- Skills title words no longer react to the pointer.
- Tests: no overlap, tilt and settle, no proximity letters in the section.

### Phase 3: skills dots removed (review)
- The skills section no longer has navigation dots.

### Phase 3: hero vertical centring (review)
- The hero fills the screen; menu and headline vertically centred at any resolution (menu start computed in CSS, server-rendered). The horizontal centring changes made by mistake were reverted.
- Tests: equal space above and below at 1920x1080, 1512x860, 1024x600 and mobile.

### Phase 3: home My work
- `HomeWork`: "My Work" title and the project grid (`#work`, the menu Work link), alternating wide and narrow cards, one-by-one reveal; mobile stack of open cards.
- Placeholder projects in `home.work`.
- Figma: homepage My work grid rows hug the 480 cards.
- figma:compare scrolls through the element so reveals run.
- Tests: list and menu link, wide-narrow pattern, reveal.

### Phase 3: home skills
- `HomeSkills`: title words and the four skill cards on a table with the throw animation, statement and About button; mobile swipe row with dots, statement, paragraph, full-width button.
- `CarouselDots` and `useActiveSlide` extracted from MyWork and shared.
- `composition.skills` tokens; lower-left signature curve; UX/UI card artwork.
- Figma: mobile skills dots linked to `Surface/surface-primary`.
- Tests: skills heading and list, throw lands on the Figma place, mobile dots follow.

### Phase 3: home hero
- `HomeHero` (`src/sections/home/`): proximity headline with the scalable badge and the eyes in slots between the words, desktop and mobile line breaks, sets `--menu-start`.
- `ProximityText` and `Letters` with a shared proximity controller; `motion.proximity` tokens.
- `HomeCurves`: the signature curves from Figma on a blue stage, placed with `--frame-unit`.
- Tokens: `composition` group in code-tokens.json (generator emits shared and mobile values), `--frame-unit`, `layout.frame-desktop` and `frame-mobile`.
- Figma: hero layers aligned to tokens (menu 224, headline 288 and centred, hero 968; mobile headline frame 240, hero 552).
- Scripts: `figma:crop`; `figma:compare --keep-menu yes`.
- Tests: h1 and hidden copies, Figma framing at both sizes, graphics in place, proximity on hover and release, menu from the hero to stuck and compact; console checks on the homepage.

### Phase 2, batch 4: work detail sections
- `WorkHero`, `WorkIntroSection`, `WorkContentBlocks` with `WorkContentBlocksCard`, `MyWork` (grid on desktop, swipe row with dots on mobile).
- `workDetail` copy in `src/content/work/index.ts` (details label, Other Projects, card CTA as FPO).
- `/components/preview`: page-width sections at full width; style guide links to it. Registry `section` flag.
- CardWork: the photo is sized to its cover size so the hover zoom keeps covering narrow cards.
- Compare scripts hide the live menu and Next's dev badge.
- Figma: hero padding, dots, grid gaps and heights linked; mobile intro variant fixed (width 390, hugging, set enlarged); content block card width binding tried and reverted.
- Tests: hero details and dots, intro blocks, content block columns and stacking, My work list, columns, zoom coverage and swipe dots; axe and console checks on the preview page.

### Phase 2, batch 3: cards and hero badge
- `CardSuit` and `CardHomeSkills` (in `src/components/CardHomeSkills/`), skill labels and suits in `home.skills`.
- `HeroScalableIcon` with the quarter-turn hover.
- `CardWork`: desktop hover reveal (transform only, measured lift and crop), always open on mobile and touch, one link over the card.
- `Button` `presentational` (non-interactive look-alike for use inside links).
- FPO asset `assets/shared/shared-work-card-phone-fpo.jpg` (from the Figma card image).
- Figma: card-work, card-home-skills and suit sizes linked to variables; suits moved to 8px from the corners; badge colors rebound to `Button/Artwork/*`.
- Compare scripts wait for lazy images. New Figma refs and manifests for the four components plus the mobile work card.
- Style guide: tighter demo panels on mobile. `transformOrigin` added to the React SVG types.
- Tests: card-work link, reveal, focus and mobile layout; badge lands on the Figma hover geometry; skill card size and suit corners.

### Phase 2, batch 2: eye, Menu, Footer
- `HomeEye` with cursor follow and idle iris, one shared controller and frame loop. Tokens `motion.eye`, `--eye-iris-idle-scale`.
- `Menu` (sticky, compact on scroll, Motion layout resize), `MenuBar`, `MenuButton`, `MenuSpacer`, `--menu-clearance`. In the root layout.
- `Footer` with Copy email (clipboard, Copied state, status announcement). In the root layout. Icon `check` added.
- Figma: compact desktop Menu label fixed (Work to Lab).
- Fixes: tertiary Button min width, style guide grids on mobile, hydration of the reduced-motion note, grid margin relative to the container.
- Tests: menu states and position, menu focus ring, eye follow and idle, footer copy, no console errors with and without reduced motion. Axe skips only marked contrast exceptions.
- `figma:compare-set` tolerance option.

### Phase 2, batch 1: Button
- `Button` with every Figma variant: variant, surface, state, icon, size; link and button rendering; loading and disabled states.
- Demo on `/components` (all 54 variant, surface and state combinations, plus icon and size), forced states via `data-force-state`.
- Tokens: `--motion-scale-press`, `--motion-scale-hover`, `--ease-linear`, `--z-index-below`.
- `npm run figma:compare-set`: compares every variant of a component set against the demo. Button: 69 variants, all sizes match Figma.
- Tests: focus ring, inverse ring, icon-only name, loading, disabled.
- Style guide uses the minimum page margin so wide demos fit.

### Figma: unlinked values
- Linked every unlinked spacing, size, radius, stroke and color value in Figma to the nearest existing variable (547 layers). New primitive `scale/1`.
- Code: `--scale-1`, `--icon-size-small`, focus ring offset 4px. Re-exported Primitives.

### Phase 1: setup
- Next.js 16 (App Router), React 19, TypeScript, CSS Modules. Motion 15, Lenis 1.3.
- Token pipeline: Figma variables exported to `tokens/figma-variables.json`, code-only tokens in `tokens/code-tokens.json`, generator `npm run tokens` (CSS variables with Desktop and Mobile modes, fluid display type, custom media breakpoints, type classes, typed TS).
- Mona Sans variable via next/font (weight and width axes, italic).
- `Icon` component: Material Symbols SVG at the Figma specs, `npm run icons` / `icon:add`.
- Motion layer: presets, `useFrameLoop`, `damp`, MotionProvider (reduced motion, Lenis on Motion's frame loop).
- `/components` style guide with all foundations: color, typography, spacing, radius, layout, motion (live demos), icons, z-index, opacity, breakpoints.
- Lint rules: tokens only in CSS (Stylelint), no copy in JSX (ESLint), no em dashes (`check:copy`).
- Tests: tokens match Figma at 1920 and 390, axe WCAG A/AA. `figma:compare` tool.
- Docs: CLAUDE.md, README, design tokens, components, motion, pages, content, decisions, FPO.

### Phase 0: Figma clean-up
- Renamed variables and variant properties, fixed footer button surface, matched Mobile text weights to Desktop. See DECISIONS.md.
