# Tokens

`scripts/palette.js` exports `generatePalette(hex)`. It returns:

- `brand`, `accent`, `gray`: scales with steps 50, 100, 200 … 900, 950, generated in OKLCH so each step has even lightness whatever the hue. The accent hue is the brand hue rotated by about 37°.
- `base`: every scale step as `brand-500`, `accent-200` …, plus an `on-*` colour (black or white) for text on top of it, and the gradients.
- `light` and `dark`: the semantic roles for each mode.

Write `base` and `light` into `:root`, and `dark` into `[data-theme="dark"]`.

## Semantic roles (brand #332D52)

| Role | Light | Dark |
|---|---|---|
| `--background` | #f8f8f9 | #0b0b0d |
| `--surface` | #fefeff | #1d1d20 |
| `--text` | #0b0b0d | #f8f8f9 |
| `--muted` | #47464d | #a8a7ae |
| `--border` | #c2c1c7 | #47464d |
| `--primary` | #5d597e | #8d89b1 |
| `--primary-hover` | #474361 | #a7a4c5 |
| `--primary-pressed` | #312e45 | #c1bfd7 |
| `--primary-subtle` | #dcdbea | #312e45 |
| `--focus-ring` | #474361 | #a7a4c5 |
| `--selection` | #d2b9d1 | #5b3a5a |
| `--accent` | #764e75 | #a97ea8 |
| `--success` | #006a31 | #6fdc8e |
| `--warning` | #774f00 | #f8b23d |
| `--error` | #9a2831 | #ffa5a3 |
| `--info` | #0058a2 | #92c5ff |
| `--headline-end` | #5b3a5a | #be9bbd |

Each role also has `--on-<role>` for text on it. Status colours (success, warning, error, info) are tuned toward the brand hue.

## Gradients

`--gradient-primary`, `--gradient-vivid` (brand to accent), `--gradient-soft`, `--gradient-glass` (tint only, add backdrop blur separately), `--gradient-text`.

## Brand presets

Seeds chosen after the theme-factory palettes. Each one goes through the generator, so contrast rules still hold.

| Preset | Seed |
|---|---|
| AS Design UI (default) | #332D52 |
| Ocean Depths | #2D8B8B |
| Sunset Boulevard | #E76F51 |
| Forest Canopy | #2D4A2B |
| Modern Minimalist | #36454F |
| Golden Hour | #C1666B |
| Arctic Frost | #4A6FA5 |
| Desert Rose | #B87D6D |
| Tech Innovation | #0066FF |
| Botanical Garden | #4A7C59 |
| Midnight Galaxy | #4A4E8F |

## Motion tokens

| Token | Value | Use |
|---|---|---|
| `--ease` | cubic-bezier(.22,1,.36,1) | Everything by default; also used in Figma |
| `--ease-back` | cubic-bezier(.34,1.36,.64,1) | Small overshoot for indicators and swatches |
| `--dur-fast` | .18s | Hover and press |
| `--dur` | .32s | Opening and closing |
| `--dur-slow` | .9s | The page entrance |
