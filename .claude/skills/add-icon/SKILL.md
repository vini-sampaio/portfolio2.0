---
name: add-icon
description: Add a Material Symbols icon to the Icon component. Use when a design needs an icon that is not in src/components/Icon/icons.json.
---

# Add an icon

1. Identify the Material Symbols name (snake_case, fonts.google.com/icons). The Figma layer is usually named `Icon / <name>` with hyphens; convert to underscores (`chevron-right` → `chevron_right`).
2. `npm run icon:add -- <name>`. It downloads the SVG at the project specs (tokens/code-tokens.json `icon`: Outlined, weight 300, grade -25, optical size 24, fill 0) and regenerates `icons.generated.ts`.
3. If the download fails with 404, the name is wrong. Check it, never draw the icon by hand.
4. Use it: `<Icon name="<name>" />` (decorative) or `<Icon name="<name>" label={copy.x} />` (meaningful, label from content).
5. It appears on `/components#icons` automatically.
6. Never change specs per icon. If the design needs a different weight or fill, ask: it changes the token for every icon.
