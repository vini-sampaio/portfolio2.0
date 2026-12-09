# Decisions

Short log of choices where Figma, the annotations and the rules disagreed, or where a default had to be picked. Newest first.

## 2026-12-06 (Phase 5: About personal references)

| Topic | Decision |
|---|---|
| Clock second hand | Figma's hand sits 1.5 deg off and about 2px off the centre; redrawn upright on the shared pivot (115, 115) with the same width and reach, so it turns exactly on the axis of the other hands. Smooth sweep, like the other hands. |
| Topics desktop layout | New Figma 415:5855 replaces the pinned card with dots on desktop: blocks scroll, the graph sticks. Navigation is plain scrolling, so the dots are gone on desktop. The graph is the existing d3 graph, not the new Figma picture (kept as asked), placed in Figma's area (from 718, 1237 wide, past the right edge, clipped). Mobile has no new frame and keeps the pinned card. |
| Loading screen | Figma 500:6458 (desktop only, no annotation). "If needed": shown on the first visit of a browser session, skipped on reloads and later pages (sessionStorage, checked before the first paint so it never flashes). The percentage is real progress (fonts, eager images, load event), never faster than 1.2s. The curves are the homepage hero curves (same geometry and places in Figma), so `HomeCurves` is reused, with its mobile set on phones. Mobile has no frame: smaller eye (scale/120) and gap (scale/24). Figma's eye is 190 wide: nearest scale/192. |
| Loading screen in tests | Every test browser is a first visit, so tests switch the screen off with a localStorage flag (`site-loading-off`), read by the same pre-paint script; `tests/loading.spec.ts` runs without it. |
| Graph words | Figma 495:6153 lists words per hub, personal words and cross-links. "Design systems" and "Lix" appear only in the cross-links: added as words (Design systems under Design, Lix loose) so the links exist. Obsidian's bridge to personal life links it to Reading. Left unconnected at the edges, per the tips: Cooking alone, the other personal words in loose pairs. |
| Lix App case study | Copy and images taken from the live page up to Projects, in its order, mapped onto the template sections: chapter titles (h2-cases) become intros, h3 groups become 1 to 4 column blocks, the blue "How I used AI" callouts become intros (no callout style in Figma yet). The tools list keeps its tags as the eyebrow ("Plan · AI · MCP"). Two tool names copy the live page ("FigJam" for assets generation and for code) but its own tools image shows other tools there: kept and marked fpo() to confirm. |
| GM Live Experience copy | From the live page in its order. "Appendix — Implementing Closed Captions" becomes "Appendix: Implementing Closed Captions" (no em dashes). The paragraph that introduces the caption decisions (after the captions image on the live page) joins the appendix text above the image; the decision headings drop their trailing periods; the closing paragraph is an untitled content block with the Medium link. |
| Audi and Chevrolet copy | From the live pages in their order. Em dashes become commas or parentheses ("the brand identity, with a cleaner and more modern design, that", "UI (which I led)"); the Chevrolet style guide's spaced hyphens become commas. Paragraphs run together on the live pages are split. "Click here to check the Style Guide." is dropped: it links nowhere on the live page. |
| Chevrolet mockups and flags | The live pages cut long mockups (here and on The Bar, ChefTime and Oliver Press) into stacked slices (one Equinox page in nine, a Brazil page in two, Colombia in two). Here each image gets its own rounded frame, so the slices are joined into one image per page (`mockups-equinox`, `mockups-brazil-safety`, `mockups-colombia`). The four country flags beside the Digital Retail Platform text are left out: small decorative images with no slot in the template, and the countries are named in the summary. |
| Other Projects count | Figma shows three cards. With eight studies, listing every other one would be seven: it shows the next three in homepage order, wrapping around, so every study is suggested from another. |
| The Bar, Chevy EV, ChefTime, Oliver Press copy | From the live pages. The Bar and Oliver Press have no chapters (summary, then images). ChefTime's The Problem and The Solution become two side by side content blocks, as on Lix. Obvious typos fixed on ChefTime: "cook using then" (them), "outside the county" (country), "more modern and taste" (tasty), "Pão de Açucar" (Açúcar). The ChefTime live page shows its footer slice twice, the first time where slices 05 and 06 (the top of the desktop home) would go: the duplicate is left out, so the desktop home starts at its contents section. |
| Case study media | The live pages' Vimeo videos are not embedded: the template has image sections only. Their still frames stand in (every cover except Chevrolet Latin America, Audi's two UI prototypes, the Chevrolet style guide, The Bar menu, the Chevy EV quiz and charging page). A video section can come later. |
| Case study links | "Try the app" and "Components preview page" are links on the live page; Figma's Work components have none. They use the existing tertiary Button with the outward arrow (`WorkLink`), new tab. |
| Content blocks alignment | Figma centres blocks vertically in their row, so with blocks of different lengths (Lix tools, 7 blocks) the headings sit at different heights. Kept as Figma; review. |
| Instant navigation | Next 16.3 flags `/work/[slug]` for reading params outside Suspense. Every slug is prerendered and the whole page depends on it, so the route opts out (`instant = false`) instead of a loading skeleton; the page transition covers the load. |
| References images | Figma 427:6034: 3 fixed (with the words) and 18 random for 8 scattered spots. Review: random appear and disappear, each at most 4s on screen, later raised to 8s. Chosen: 3.6 to 8s per image (both doubled), 0.3 to 1.4s gaps, never the same image twice at once. Decorative (empty alt). Mobile needs four images and Figma has three fixed: the fourth uses random-01. |
| Hidden pages in the DOM | With `cacheComponents`, Next keeps a page you left mounted and hidden (inline `display: none`). Page-level CSS that looks for page content with `:has()` must skip hidden pages (`main:not([style*='display: none'])`), as the home hero's `--menu-start` rule now does. |
| Page transition | Reference marimba.design: only its solid panel (its loader logo and progress bar left out), in black (`Background/background-tertiary`). Timings and easings read from its code: up 0.6s power3.out, off 1.3s power3.inOut. Click interception in the capture phase, so next/link skips it, then `router.push` once covered; back/forward get no overlay (as on the reference). |
| Menu hover spacing | Figma's compact menu had 0 right padding (the hover pill 1px from the outline, the focus ring over it) and 32px mobile buttons (8px above and below). Review: even 4px all around. Compact right padding `scale/4`, mobile buttons 12px vertical padding (40 tall). Updated in Figma too. |
| Graph styles | Figma 417:5877 colours the words, dots and links with primitives, the dot #BBB (neutral/1100, Figma 417:5882) and the link #DDD unlinked (exactly neutral/1300); the word is 12/16, set from scale/12 and scale/16 as in Figma (no text style). They reach the CSS as component tokens (`--about-topics-word-color`, `-dot-color`, `-link-color`), not as primitives in the component. Figma has two node styles, so topic hubs no longer draw larger when not current. Grey #777 words on white are 4.5:1. |
| Graph loading | The graph's code (including d3-force) and its layout load only when the graph area scrolls into view, so its settling animation plays in front of the viewer and the page loads lighter. |
| Topics overlap | Like the homepage: the hero is in a `StickyStage` and the white topics section slides up over it. Not in Figma. |
| Two statements | Desktop says "On top of my professional path, I still think / my references are products of my experiences"; mobile says "I’m product of my experiences, which are my references" with no intro. Both are built, one shown per breakpoint (display: none keeps screen readers to the visible one). Each statement is an h2 read once as a sentence. |
| Images | A mood collage: decorative (empty alt). FPO until the final images land in `assets/about/`, same file names without `-fpo`. |
| Pop-in order | Annotation: "pop up one by one". Reading order: the inline images first, then the scattered ones in Figma layer order, `stagger.slow` (0.24s) apart. |
| Floating | Annotation: floating slowly, except the images after "my", "products" and "of". Values not in Figma: a 12px drift (`scale/12`) over 7s, alternate, each image at its own phase. Mobile images are all inline, so none float there. |
| Float positions | Figma places them in page pixels; in code they are em of the statement from its top centre, so they follow the fluid type between 1024 and 1920. The two at the edges stay cut off by the viewport, as in Figma, with no horizontal scroll. |
| Mobile line height | Figma overrides Display M to 1.2 (57.6px) on mobile, unlinked. Code uses `scale/56`, the nearest variable (the section is 4px shorter). Not yet bound in Figma. |
| Spacing | Desktop top 362 and bottom 365 became `scale/360` and `scale/368`; mobile top 61 became `scale/64`. |

## 2026-12-05 (Phase 5: About skills and experience)

| Topic | Decision |
|---|---|
| Scroll carousel | Annotation: a vertical carousel, scrolling moves to the next topic. The section is one screen of scroll per topic and its card stays pinned (sticky) meanwhile; the current topic fades and rises in. Desktop dots are buttons that jump to a topic (smooth scroll). All topics are in the page for screen readers. |
| Topic count | Mobile Figma said 01/03, desktop showed 4 dots: started with 3 placeholder topics. Now 4 real topics (Figma 415:5876); the counter and dots follow the content. |
| Graph | Annotation: FPO words, blue dots, Obsidian's interactions. d3-force (new dependency, about 20KB): the graph settles into place, hovering a node highlights it, its links and its neighbours and dims the rest, nodes can be dragged and the graph follows. Not implemented: Obsidian's wheel zoom and pan (they would fight the page scroll). Reduced motion: laid out at once. Decorative (aria-hidden). |
| Topic and graph | Each topic has a hub node; the current topic's hub grows (`about-topics.active-scale`). Annotation: "the main work related to it will increase". |
| Card size | Desktop card inset 123 and 810 tall in Figma: `scale/120` and `scale/800` (nearest), so 1680x800 at 1920. |
| Mobile | The pinned section is a full screen: text below the stuck menu, the graph fills the rest. Only hub labels show on mobile (and labels of what you touch), like Obsidian zoomed out; with all labels a phone-sized graph is unreadable. |
| Labels | Caption style, upright (Figma's graph labels are not italic). |

## 2026-12-05 (Phase 5: About hero)

| Topic | Decision |
|---|---|
| Display XXL | The statement had no text style (260px, 80%, -10; mobile 70.5px). New Figma style Typography/Display XXL with variables in Typography Semantics, nearest values: 256/208 and -10 desktop, 72/56 and -3 mobile. Applied to the hero statement in both frames. Fluid like the other display styles. |
| Slots | Clock, globe, brands card and cats sit in em-sized slots between the words (composition tokens `about.*`, measured in Figma), so they move and scale with the text. Lines centred; Figma left-aligned "2 cats / supervising", about 13px off centre. |
| Mobile artwork | Figma mobile uses black circles for the clock, globe and cats (placeholders); the real artwork takes their places and sizes. The mobile brands card shows the logo only (no dots), as in Figma. |
| Clock | Annotation: time passing as a real clock. Hands show the viewer's local time and turn at real speed (CSS animation started with a negative delay; `motion.clock`). Reduced motion: shows the time, does not move. |
| Brands gallery | Annotation: real logos, advancing on its own and with the dots. Figma has one logo (Cadillac) and eight dots: the same logo fills the eight slides as FPO until the real logos arrive. Crossfade every `motion.carousel.interval` (3s), paused on hover and focus (WCAG pause), off under reduced motion. Dots are buttons with a larger hit area than the drawn 8px dot. |
| Semantics | "About me" is the page h1 (H2 style desktop, Body M mobile). The statement is read once as a sentence; the visual words are hidden from assistive tech; the gallery stays operable. |
| Contrast | "Global" and "Brands" are black on blue: the accepted exception from kickoff, marked `data-contrast-exception`. |

## 2026-12-05 (Phase 4: Work Detail template)

| Topic | Decision |
|---|---|
| Route | `/work/[slug]`, statically generated from content. The template is a real page at `/work/template`, noindex and never listed, so it always shows what a new study starts from. |
| Content model | A case study is data: hero fields, a card for lists, and `sections` in page order (image, intro, blocks), so the page order and the number of sections are free per study. |
| Images | Figma "image" frames: inset by `layout/grid-gutter`, `radius/xl`, at the image's own proportions (Figma's 1856x1035.9 is the photo's 2752x1536). The first image loads with priority. The others rise and fade in as they scroll into view, once (review; the homepage card reveal); the first, already on screen, stays still. |
| Other Projects | Every other case study; with none yet, the template shows three FPO cards of itself and a real study shows none. |
| Top of the page | `MenuSpacer` (menu clearance 80, mobile 64), as Figma's menu container. |
| Template copy | Figma's placeholder text, all `fpo()`. |

## 2026-12-05 (Phase 3: home My work)

| Topic | Decision |
|---|---|
| Overlap (review) | Once the end of the skills section (after the About button) reaches the bottom of the screen, the blue stage (hero and skills) holds still and My work slides up over it. The stage is sticky with top = screen height minus its own height (measured, `HomeStage`); until measured it scrolls normally. Not in Figma. The title has no pointer effect (tried and removed in review). |
| Grid | Three columns, `gap/md`; the 1st and 4th card of every four span two columns, so any number of projects keeps Figma's alternating wide-narrow rows. Figma grid rows were squeezed by a fixed 1465 height (cards are 480): rows now hug, the grid is 1472 and the section 2184. |
| Reveal | Annotation: the cards appear one by one when the section is reached. Rise and fade (`reveal` preset), `--stagger-loose` apart, once. Reduced motion: fade only. |
| Projects | Placeholders (FPO titles, text and `/work/template` links) until the case studies exist in Phase 4; the card button label is the shared FPO "More About Me". |
| Mobile text | Figma mobile cards have a longer description; the placeholders use the desktop text, so mobile is 288 shorter in the comparison (48 per card). |
| Comparisons | figma:compare now scrolls through the element like a visitor, so scroll-triggered reveals have run before the capture. |

## 2026-12-05 (Phase 3: home skills)

| Topic | Decision |
|---|---|
| Placement | Cards and title words keep their Figma places (composition tokens `--skills-*`: card centre and rotation, word position, from the section centre and top). Fixed size: the table fits from 1024 up. |
| Throw | Annotation: cards start stacked at the centre and are thrown out when the table is reached. They start on the centre of the four with a slight tilt, then slide to their places (`--duration-slower`, `--ease-out`), top card first, `--stagger-loose` apart. "Ease in" in the annotation read as easing into place: a thrown card is fastest at release and settles. Once per visit. Reduced motion: shown in place. |
| One list, two layouts | The same list is the desktop table and the mobile swipe row; the cards are server-rendered, only the throw trigger and the dots are client code. |
| Mobile row keyboard | The cards aren't links, so the row itself is focusable (arrow keys scroll it); axe requires it. |
| Mobile suits | Figma's mobile cards are two "Visual Design" hearts (placeholders); the build shows the four skills with their suits, as on desktop. |
| Cards closer (review) | Each desktop card moved toward the centre of the four as far as it goes without touching another card (16px apart) or a title word: UX/UI 43px, Visual Design 26px, Design System 9px, Design Engineer 8px (the last two nearly touched already). Figma still has the original positions. A test checks no two cards overlap. |
| Card tilt (review) | Each card leans toward the mouse, up to 12 degrees per axis with 900px perspective, without changing size (review: tilt only); snappy spring. Mouse only; reduced motion drops it. The hovered card comes to the front. Tokens `motion.tilt`. |
| Title words (review) | The skills title words no longer react to the pointer (plain text, hidden from assistive tech; the h2 is read once). |
| Dots removed (review) | The skills section has no navigation dots (they also showed on desktop by mistake). `CarouselDots` stays for My work. |
| About copy | Statement and the mobile-only paragraph are Figma placeholders (FPO), including the "ears" typo. The button goes to /about (built in Phase 5). |
| Card artwork | Exported from Figma as SVG, upright (the card rotates it), white: UX/UI kettle, Design System components, Design Engineer code brackets. Visual Design keeps the default slot artwork. |
| Proximity | The title words use ProximityText too (the annotation planned reuse on a section title). |

## 2026-12-05 (Phase 3: home hero)

| Topic | Decision |
|---|---|
| Hero height | Figma frame is 970 (the annotation said 1050). Figma wins; layers aligned to tokens in Figma: menu 225 to 224 (`scale/224`), headline 16 below the menu (`gap/md`) and 200 above the section end (`scale/200`), so the hero is 968. Mobile headline frame 243 to 240 (`scale/240`, its five lines), hero 552. |
| Headline centring | The Figma headline sat 4px left of the page centre (hand placement); centred in Figma. |
| Menu stick | 32px from the top (Figma frames), not the annotation's 40. Unchanged from Phase 2. |
| Vertical centring (review) | The hero fills the screen (100svh) and the menu plus headline, as one group, are vertically centred in it at any resolution: the menu starts at (screen height - group) / 2, never above its stick position (32, mobile 16), and the same space follows the headline. Figma's fixed positions (menu at 224, hero 968; mobile 96, hero 552) are only matched on a screen of that height. Replaces the `menu-start` and `bottom` hero tokens with `menu-start-min` and `lines`. |
| Headline lines | Desktop and mobile break differently in Figma (4 and 5 lines, the mobile copy has no left eye), so both are rendered and one is shown per breakpoint; a single screen-reader copy of the sentence. Trailing spaces from Figma are kept (they shift two lines by half a space, as in Figma). |
| Slots | Badge and eyes sit in em-sized slots replacing Figma's runs of spaces, measured from Figma at 1920 and 390 (`composition.hero` tokens). Word positions match Figma within 1px, except line 1 (about 3px narrower: letters are separate boxes for the effect, so kerning between them is lost). |
| Proximity numbers | The annotation was written for a 77.69px title with -2px spacing. Figma's title is Display XL (120px, -4px). The radius scales with the text (1.416 em); the tightening is a delta in em (-0.0772em), applied to each title's own resting spacing; weight and width targets 700 and 125 as annotated. Tokens in `motion.proximity`. |
| Eye idle | The annotation says 80%; the iris shrinks 30% (to 70%) as decided at kickoff. |
| Curves | Exported from Figma, clipped to the page frame, drawn behind the content on a blue stage shared with the next section. Placed in Figma page pixels times `--frame-unit` (100vw / 1920, or / 390 on mobile), so they keep their place relative to the page edges; at 1024 the right curve just touches the end of "catching". In Figma they are above the sections; in code they are behind, so they never cover text at narrower widths. |
| Hero scaling | The annotation's design-pixel unit is the existing `--fluid`: Display XL scales below 1424px wide and everything in the headline is in em, so the composition scales with it. |
| Live menu in comparisons | Figma shows Lab in the menu; the live menu hides it until the Lab page exists. |

## 2026-12-05 (Phase 2, batch 4: work detail sections)

| Topic | Decision |
|---|---|
| Figma: hero padding | Work-Hero desktop side padding was `scale/304`; rebound to `layout/grid-margin` (same 304 at 1920, fluid below). |
| Figma: hero dots | 8px and 4px linked to `scale/8` and `scale/4`; color from the primitive neutral/000 to `Titles/titles-primary` (same black). |
| Figma: fixed heights | work-content-blocks columns 1 and 2 (372) and the My work cards grid (477.67, cards are 480) now hug their content; no visual change. |
| Figma: My work | Grid gaps 16 linked to `gap/md`; mobile dots from the primitive primary to `Surface/surface-secondary`. |
| Figma: mobile intro variant | Was 648 wide; now 390 like every mobile frame, its frames hug, and the component set grew so it isn't clipped. |
| Figma: content block card width | Linking its default width (400) to `scale/400` made every instance 400 wide; reverted the same minute and the instances fill their columns again. Component default widths stay unlinked when instances stretch. |
| columns=1 | Kept as Figma: the two-column grid with one block (left half), not a full-width block. |
| Content block headings | Eyebrow and title in an `<hgroup>`, title h3 (the intro section above is h2). |
| Intro section blocks | Detail block and both bodies optional: the project page uses the intro title alone for its second chapter. |
| Hero heading | h1 on a case study. The style guide renders it as h2 to keep one h1 per page. |
| My work dots | Figma shows 4 dots for 3 cards; code draws one dot per card. The dots are decorative (8px is below the touch target size); swipe, or tab through the card links. |
| My work mobile card text | Figma's mobile card has a longer description than desktop; the demo uses the desktop text, so mobile is 48px shorter in the comparison. |
| Section previews | `/components/preview` renders page-width sections at full width (noindex), for review and Figma comparison. |
| Work card zoom bug | The hover zoom scaled the photo's box, so on cards narrower than 480 the photo stopped covering the sides. The photo is now sized to its cover size and scaled as a whole. |
| Card CTA label | "More About Me" (Figma text) kept as FPO in `workDetail.cardCta` until the real label is decided. |

## 2026-12-05 (Phase 2, batch 3: cards and hero badge)

| Topic | Decision |
|---|---|
| Figma: unlinked sizes | Linked to the nearest variable, same rule as before: card-work height 478 to `scale/480`, card-home-skills 278x320 to `scale/280` x `scale/320`, card suits in the skill card to `scale/56`. |
| Figma: suit offset | Suits sat 10px from the card corners. Positions can't take variables, so they moved to 8 (`scale/8`, ties round down). |
| Figma: badge colors | hero-scalable-icon used the primitives neutral/000 and 1500; rebound to `Button/Artwork/dark` and `light`, the colors of the eye next to it in the hero. |
| Badge size | The component is 118px (artwork, not linked). The hero sets its size in Phase 3; the style guide shows it at `scale/120`. |
| Badge hover | Figma has two states only. The hover bracket is the default one turned 90 degrees, so each bracket rotates a quarter about a pivot solved from both states; it lands exactly on Figma (test checks under 0.5px). |
| card-home-skills device | The Figma desktop and mobile variants are identical, so the component has no breakpoint change. |
| card-home-skills suit | Figma swaps the nested suit per card; in code it is a `suit` prop. Labels and suits per card live in `home.skills`. |
| card-work hover motion | Transform only. The image lifts by the content height and zooms to reproduce Figma's re-crop of the shorter image box, measured per card, so the hover frame matches Figma at any width. |
| card-work corners | Kept as Figma: the image has `radius/lg` and the card `radius/xl`, so the visible top corners are 24 and, when open, the bottom ones 32. |
| card-work button on hover | Stays in its default look, as in the Figma hover state. |
| card-work link | The whole card is clickable through an empty link over it, named by the title and described by the description. A whole-card `<a>` failed axe (visible text not in the accessible name). The image is decorative (`alt=""`). |
| Button inside a link | New `presentational` Button: a span with the button's look, hidden from assistive tech, so cards don't nest interactive elements. Not a Figma variant. |
| Touch at desktop width | Devices without hover show card-work open, like mobile, so the text is never unreachable. |
| card-work CTA copy | Figma says "More About Me" on the work card; kept in the style guide demo, the real label comes with the My work section. |

## 2026-12-05 (Phase 2, batch 2: eye, Menu, Footer)

| Topic | Decision |
|---|---|
| Order | The eye was built in batch 2 because the compact Menu uses it. |
| Menu stick offset | 32px desktop, 16px mobile, from the Figma page frames (the annotation said 40). |
| Menu start | Pages set `--menu-start`; server-rendered at the right spot, so no jump on load. Default is the stuck position. |
| Menu resize | Motion layout animation (transform). Stroke as box-shadow and radius via Motion so both are scale-corrected. |
| Eye numbers | Not in Figma, so the annotation's behaviour values became `motion.eye` tokens, as ratios of the eye size (36/190 and 18/101 of the old export). |
| Figma fix | Compact desktop Menu read Work, About, Work; fixed to Lab in Figma. |
| Tertiary buttons | No min width (only primary and secondary have it in Figma). |
| Contrast exception | Marked in code with `data-contrast-exception`; axe skips only those elements. |
| Grid margin | Now `max(min, (100% - 1312px) / 2)`: relative to the container, so it works in demos and ignores the scrollbar. |
| Text widths | Figma rounds text boxes up; browser labels are under 1px narrower. Set comparisons allow a 2px tolerance where widths come from text. |

## 2026-12-05 (unlinked Figma values)

| Topic | Decision |
|---|---|
| Unlinked values | All linked in Figma to the nearest existing variable (table in DESIGN-TOKENS.md). |
| 1px borders | New primitive `scale/1` instead of rounding to 2px, which would double the secondary button border. |
| Button spinner | 20px became `scale/24` on default buttons, so spinner size = icon size (24 default, 16 small). |
| Focus ring | 2px ring, 4px outside the element (`--focus-ring-offset` corrected from 2 to 4 to match Figma). |
| About headline | Not linked yet; handled in the About phase. |

## 2026-12-05 (kickoff and Phase 0)

| Topic | Decision |
|---|---|
| Annotation numbers vs Figma | Figma wins for every size, spacing and timing. Annotations define behaviour. Annotation distances are scaled to Figma sizes. All resulting numbers become tokens. |
| Eye idle | After 1.5s still, the iris shrinks 30% (scale 0.7). Combines the eye annotation (1.5s) and the Menu annotation (30%). |
| Motion exceptions | The hero proximity headline may animate weight, width and letter spacing. The menu resize uses a transform-based layout animation. |
| Contrast | Blue #0000ff on black (2.4:1) accepted for now: footer "Say hi!", black words on blue in About. An alternative design will follow. |
| Breakpoints | One breakpoint at 1024px. Mobile mode below. Content column capped at 1312px; display type fluid between 1024 and 1920. |
| Icons | Material Symbols as SVG. Outlined (not specified, default), weight 300, grade -25, optical size 24, fill 0, 24px. Verified: matches the Figma chevron path. |
| Menu | "Work" scrolls to the My work section on the homepage. "Lab" is hidden until the Lab page exists. |
| Text style weights | Mobile weights match Desktop for every style (fixed in Figma: h4, h5, display-m, h1, body-s). |
| Figma names | Fixed in Figma: variable typos (tertriary, furface, title-primary, stroke group), lowercase variant properties and values, Button `Type` renamed to `variant`, `Property 1` replaced by `state` / `device` / `suit`. |
| Footer button | "Copy email" uses Surface black on the black footer (was blue). Changed in Figma too. |
| Pages | About is in scope (frames renamed Desktop-about and Mobile-about), after Work Detail and before Lab. |
| Language, hosting | English only. Vercel. |
| Styling | CSS Modules + generated CSS variables, no Tailwind (same model as the Lix project). |
| Style guide | `/components` ships to production, noindex, no menu link. |
| Proposal token | `Accent/accent-orange (Option B proposal)` excluded until decided. |
| Content block alignment | Blocks side by side align to the top of their row. Figma centres them vertically, which put eyebrows and titles out of line when the bodies differ in length. |
