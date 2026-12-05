---
name: figma-compare
description: Compare a built component or section against its Figma frame and present the result for review. Use after building or changing any section or component, before asking the user to review it.
---

# Compare with Figma

1. Find the node id (docs/PAGES.md or docs/COMPONENTS.md).
2. `get_screenshot` with `maxDimension` = the node's width (1x), download it with curl into `tests/figma-refs/<page>-<section>-<device>.png` (e.g. `home-hero-desktop.png`). These refs are committed so later changes can be re-compared.
3. Make sure the element has a stable selector, e.g. `data-section="hero"` on the section or `data-component="button"` in a demo.
4. Dev server on port 3100 (`npx next dev -p 3100`), then:
   `npm run figma:compare -- --figma tests/figma-refs/home-hero-desktop.png --url / --selector "[data-section=hero]"`
   For mobile refs pass `--width 390`.
5. Open `comparisons/<name>.png` (side by side) and look at it. Use `comparisons/<name>.html` (overlay slider) for alignment.
6. Fix real mismatches. Expected differences: live text rendering, animation start states (the script runs with reduced motion so things sit at their final position), FPO content.
7. Show the user the side-by-side image, list any deliberate differences, and wait for review. Update the status in docs/PAGES.md or docs/COMPONENTS.md to `review`.
