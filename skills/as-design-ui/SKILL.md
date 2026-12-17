---
name: as-design-ui
description: Build or restyle web pages and Figma prototypes with AS Design UI, Abdulrahman Sharaf Addin's one-colour design system. Use when a page should use AS Design UI or its Chroma tokens, needs light and dark themes generated from one brand colour, the sculpted layered artwork, or the AS Design UI motion system, or when working with the Chroma Figma plugin.
---

# AS Design UI

AS Design UI turns one brand colour into a complete light and dark website theme. It has four parts:

- **Tokens**: `scripts/palette.js` generates brand, accent and gray scales (50–950) in OKLCH, plus semantic roles for each mode. See `references/tokens.md`.
- **Components**: pill buttons, pill tabs with a sliding indicator, bordered cards with a pointer spotlight, accordions, a soft contact panel. See `references/components.md`.
- **Signature artwork**: 13 layered gradient shapes arranged in a pose (fan, sheet stack, petal ring, object row).
- **Motion**: one orchestrated entrance, then motion only in answer to an action. See `references/motion.css` and `references/motion.js`.

The source of truth is the AS-Design-UI repository (`Website Starter.html`, `Theme.css`, `palette.js`, the `Chroma/` Figma plugin). The live reference is https://aboodiqtr.github.io/.

## Apply it to a page

1. **Pick the brand colour.** Ask for one if none is given. The default is `#332D52`. For a quick start, offer a preset from `references/tokens.md`.
2. **Generate the tokens.** Run `node -e "console.log(JSON.stringify(require('./scripts/palette.js').generatePalette('#332d52')))"` and write `:root` (base + light) and `[data-theme="dark"]` (dark) custom properties, or set them at runtime as `Website Starter.html` does. Always use the semantic roles (`--background`, `--surface`, `--text`, `--muted`, `--border`, `--primary`, `--focus-ring` …), never raw scale steps, for UI chrome.
3. **Build the components** from `references/components.md`. Use Geist for Latin text; for Arabic add IBM Plex Sans Arabic as the fallback and switch the page to `dir="rtl"`.
4. **Add the artwork** to the hero and project cards with one pose per artwork.
5. **Add motion** from `references/motion.css` and `references/motion.js`.
6. **Check the quality floor** below in a browser, at 1280 px and 390 px, in both modes.

## Quality floor

- Text contrast of at least 4.5:1 on its own background in both modes. The palette's `on-*` tokens pick black or white for that.
- Touch targets of at least 44 × 44 px on phones; a visible `:focus-visible` ring in `--focus-ring`.
- No horizontal scrolling at 360 px.
- `prefers-reduced-motion: reduce` shows every element in its final state with no movement.
- In Arabic: mirrored layout, letter-spacing reset to 0, code and tech tags kept left-to-right, arrows mirrored.

## Design principles

These come from the design system and from the frontend-design skill in this repository.

- **One memorable thing.** The sculpted artwork is the signature; keep everything around it quiet.
- **One entrance, not many.** Animate the hero once when the page loads. Do not fade every section in on scroll: scattered entrances read as a template.
- **Motion answers people.** Switching mode, filtering, opening and confirming each show what changed. Nothing loops or moves on its own after the entrance.
- **One curve everywhere.** `cubic-bezier(.22, 1, .36, 1)` on the web and in Figma, so prototypes and code feel the same.
- **Structure carries meaning.** Use numbers only for real sequences (process steps, timelines). Use dividers to separate sections, not to decorate them.
- **Plain words.** Buttons say what happens ("Export CSS", "Preview the brief"); feedback repeats the button's verb.

## Figma

The Chroma plugin (`Chroma/` in AS-Design-UI) writes the tokens as Figma variables with Light and Dark modes, builds an editable showcase, and generates Website Starter prototypes for desktop (1200 × 900) and mobile (390 × 844). Its prototypes use the same motion curve: a hero intro that fans the artwork out on open, Smart Animate between the Light and Dark frames, and card hovers that fan the shapes. When editing a Figma file directly with the Figma MCP tools, bind fills to the plugin's variables instead of hard-coding hex values.
