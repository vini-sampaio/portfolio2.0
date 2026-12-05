# Decisions

Short log of choices where Figma, the annotations and the rules disagreed, or where a default had to be picked. Newest first.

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
