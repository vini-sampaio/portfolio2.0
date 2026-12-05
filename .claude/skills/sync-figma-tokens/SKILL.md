---
name: sync-figma-tokens
description: Re-export the Figma variables into tokens/figma-variables.json and regenerate the token CSS and TS. Use when the user says they changed Figma variables, colors, spacing, radius, type styles or grids, or asks to re-sync tokens.
---

# Sync Figma tokens

File key `ZnL6O2Gvv6FC5g8Q691sv1`. Collections: Primitives, Color Semantics, Spacing Semantics (Desktop, Mobile), Radius Semantics, Typography Semantics (Desktop, Mobile).

1. `create_session` for the file, load the figma-use skill (read-only calls only).
2. Export with `use_figma`, one call for Primitives and one for the other collections (keeps returns small). For each variable return `[resolvedType[0], value per mode]`: colors as hex (`#rrggbb`, add alpha only if < 1), aliases as `{target/name}`, numbers and strings as they are.
3. Also re-read `getLocalTextStylesAsync()` names, `getLocalGridStylesAsync()` and `getLocalEffectStylesAsync()`.
4. Write `tokens/figma-variables.json` keeping its structure (`collections`, `textStyles`, `grids`, `effectStyles`, `source.exportedAt` = today).
5. `npm run tokens`, then `git diff src/styles/tokens.css` and summarise what changed in plain words.
6. `npm run typecheck && npm run test`. The token test compares CSS against the JSON at 1920 and 390.
7. Update `docs/DESIGN-TOKENS.md` if names, collections or modes changed, and add a line to `docs/CHANGELOG.md`.

## Traps

- **Alpha:** Figma colors are 0 to 1 with `a`. Keep alpha in the hex or translucent colors turn opaque.
- **Font style strings:** typography `font-style` is a string ("SemiBold"). The generator maps it to weight; an unknown word fails the build on purpose. Check `listAvailableFontsAsync` if a new style appears.
- **Renames:** a renamed variable renames its CSS variable. Search `src/` for the old `--name` and update usages in the same commit.
- **New proposals** (names with parentheses like "(Option B proposal)"): add to `exclude` in `tokens/code-tokens.json` until decided.
- **Never** hand-edit generated files (`src/styles/tokens.css`, `media.css`, `typography.css`, `src/tokens/tokens.ts`).
