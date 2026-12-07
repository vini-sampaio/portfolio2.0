# Content and assets

## Copy

- All copy lives in `src/content/`: `site.ts` (name, SEO, nav, footer), `home.ts`, `about.ts`, `styleguide.ts`, `work/` (case studies).
- Components receive copy as props or import it from content. Text in JSX fails ESLint.
- Alt text and aria labels are copy.
- No em dashes (`npm run check:copy`).

## FPO (placeholder) content

- Copy: wrap it, `fpo('Over 10 years of experience')`.
- Assets: name them with a `-fpo` suffix, `work-detail-gallery-01-fpo.webp`.
- `npm run fpo` regenerates `docs/FPO.md`. Replacing an item removes the marker or suffix; rerun the script.
- Placeholder images keep the aspect ratio of their Figma frame.

## Assets

```
assets/
  index.ts        the only place asset paths are written
  shared/         used on two or more pages (placeholder work image, logo)
  home/
  work-detail/
  about/
  lab/
public/media/<page>/   files fetched by URL at runtime (video, .glb)
```

**Naming:** `<page>-<section>-<subject>[-<variant>][-fpo].<ext>`, lowercase kebab case, numbers padded to two digits.

| Example | Meaning |
|---|---|
| `home-hero-eye.svg` | homepage, hero section, eye |
| `shared-card-suit-hearts.svg` | used on several pages |
| `work-detail-gallery-01-fpo.webp` | placeholder, to replace |
| `about-references-cat-02.jpg` | About, references section |

Rasters go in at 2x; `next/image` serves AVIF or WebP at the right size. SVGs keep their Figma export.

Artwork that takes token colors or moves (eye, card suits, scalable badge) is not an asset file: its Figma geometry lives as inline SVG in the component folder, colored by CSS.

## Duplicating the Work Detail template into a case study

A case study is one content file, `src/content/work/<slug>.ts`, plus one asset folder, `assets/work-detail/<slug>/`. It is published at `/work/<slug>` and listed in My work (homepage) and Other Projects (every other study).

1. Copy `src/content/work/_template.ts` to `src/content/work/<slug>.ts`; rename the export and set `slug`. Remove `noindex`.
2. Fill `title`, `summary` and `meta` (year, role, discipline) for the hero, and `card` (description and image) for project lists. No `fpo()` once the copy is final.
3. Put the images in `assets/work-detail/<slug>/` (`work-detail-<section>-<nn>.jpg`, at 2x), register them in `assets/index.ts` under `workDetail.<slug>`, and write alt text (decorative images: `''`).
4. Edit `sections` in page order. Each is one of:
   - `{ type: 'image', image, alt }`: full-width image, any proportion (it keeps its own)
   - `{ type: 'intro', intro: { title, body? }, detail?: { title, body? } }`: chapter opening
   - `{ type: 'blocks', columns: 1 | 2 | 3 | 4, blocks: [{ eyebrow?, title, body }] }`: text columns
5. Add the study to `caseStudies` in `src/content/work/index.ts` (newest first), run `npm run fpo` and `npm run check`.

The homepage cards point at `/work/template` until the first case studies exist; then `home.work.projects` is replaced by `caseStudies`.

Case study options beyond Figma (see docs/DECISIONS.md):
- `link: { label, href }` on the study (under the hero details), on an intro or detail block, or on a content block: the tertiary Button with the outward arrow; external links open in a new tab and say so to screen readers (`workDetail.newTab`).
- A blank line (`\n\n`) in a summary or body splits paragraphs.
- Homepage cards: a project in `home.work.projects` can take its card from a study (`lixApp.title`, `card.description`, `card.image`, `/work/<slug>`).

Studies: `src/content/work/<slug>.ts` with assets in `assets/work-detail/<slug>/` (gm-live, lix-app, audi, chevrolet-latam).
