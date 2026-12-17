# Components

All values use the semantic tokens from `tokens.md`. Radii: 12px for inputs, 16–18px for artwork, 24px for cards, 100px for buttons and tabs.

## Buttons

```css
button,.btn{font:inherit;font-weight:550;min-height:46px;padding:11px 20px;border:1px solid var(--border);border-radius:100px;background:var(--surface);color:var(--text);cursor:pointer;transition:transform var(--dur-fast) var(--ease),border-color .2s}
button:hover,.btn:hover{border-color:var(--focus-ring)}button:active,.btn:active{transform:scale(.97)}
.cta{background:var(--primary);color:var(--on-primary);border-color:transparent;position:relative;isolation:isolate;overflow:hidden}
.cta:before{content:"";position:absolute;inset:0;background:var(--primary-hover);transform:translateY(105%);transition:transform .28s var(--ease);z-index:-1}
.cta:hover:before{transform:none}.cta:hover{color:var(--on-primary-hover)}
.cta:active{background:var(--primary-pressed);color:var(--on-primary-pressed)}
```

A link styled as a primary button may end with an arrow that says where it goes: ↗ for another page, ↓ for further down this page. Mirror the arrow in right-to-left pages.

## Tabs with a sliding indicator

A `role="group"` of `aria-pressed` buttons inside a pill track (`border-radius:40px`, `padding:4px`, `--surface` background, `--border` outline). One absolutely positioned `#slider` in `--primary` moves under the pressed button with `transform .42s var(--ease-back)`. Keep the chosen filter in the link (`?work=web`).

## Cards

`border:1px solid var(--border);border-radius:24px;background:var(--surface)`. On hover the border becomes a radial spotlight that follows the pointer:

```css
article:hover{background:linear-gradient(var(--surface),var(--surface)) padding-box,radial-gradient(220px circle at var(--x) var(--y),var(--focus-ring),var(--border)) border-box;border-color:transparent}
```

## Signature artwork

A clipped box with `background:linear-gradient(145deg,var(--brand-300),var(--brand-100) 70%,var(--accent-200))` holding 13 shapes. Each shape:

```css
.art i{position:absolute;inset:12% auto auto 31%;width:38%;height:76%;border-radius:48%;transform:var(--pose);
 background-image:linear-gradient(118deg,var(--brand-100),var(--brand-400) 29%,var(--brand-700) 59%,var(--brand-950) 85%);
 box-shadow:inset 1px 1px 1px var(--brand-100),-5px 12px 26px color-mix(in srgb,var(--brand-950) 22%,transparent)}
```

Poses, with `k = j - 6` for shape `j` of 13:

| Pose | Transform | Shape |
|---|---|---|
| Fan (hero) | `translateX(k*8%) rotate(k*10+28deg)` | Ellipse, radius 48% |
| Sheets | `translateX(k*10%) rotate(k*4deg)` | Card, radius 4% |
| Petals | `rotate(k*28deg) translateX(28%) scale(.78)` | Circle, accent gradient |
| Objects | `translateX(k*19%) translateY(sin(k*.45)*18%) rotate(-22deg)` | Tall card, radius 10% |

The hero artwork gets an arch: `border-radius:50% 50% 20px 20px`.

## Section structure

Sections are separated by a 1px `--border` rule with 36px above the content. The contact block is a soft panel: `background:var(--surface) linear-gradient(112deg,transparent,var(--primary-subtle))`.
