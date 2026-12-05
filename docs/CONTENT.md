# Content and assets

## Copy

- All copy lives in `src/content/`: `site.ts` (name, SEO, nav, footer), `home.ts`, `styleguide.ts`, `work/` (case studies), later `about.ts`.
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

(Filled in Phase 4.) A case study is one content file, `src/content/work/<slug>.ts`, plus one asset folder, `assets/work-detail/<slug>/`. Copy `_template.ts`, change the slug, replace the FPO copy and assets, add it to `src/content/work/index.ts`.
