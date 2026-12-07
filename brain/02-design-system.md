# Design System: "Engineered Motion"

> These are the **rules we build with**. They were derived from the extracted spec in [reference/strydex-design-extracted.md](reference/strydex-design-extracted.md), cleaned up and made consistent. Where this file and the reference disagree, **this file wins**.
> Status: **approved 2026-12-08** (see [05-decisions.md](05-decisions.md)).
> The live implementation is the `:root` block at the top of [`web/app/globals.css`](../web/app/globals.css).

## Feeling
A first step again: precise, smooth, assisted. It's dark and calm, with teal as the signal of energy. Motion should feel like the product moves: engineered, never bouncy or flashy.

## Colour tokens
| Token | Value | Use |
|---|---|---|
| `--canvas` | `#292C2F` | Page background |
| `--deep` | `#1E2124` | Alternate section bands, footer, header glass base |
| `--raised` | `#33373A` | Cards, panels |
| `--line` | `rgba(255,255,255,.09)` | Hairline borders and dividers |
| `--ink` | `#FFFFFF` | Headings, key numbers |
| `--body` | `#E5E7EB` | Body text |
| `--faint` | `#9CA3AF` | Secondary text, captions |
| `--teal` | `#14B8A6` | Brand primary, accents |
| `--teal-hi` | `#2DD4BF` | Teal **text** and lines on dark (passes AA), glows |
| `--teal-lo` | `#0F766E` | Gradient ends, deep fills |
| `--teal-btn` | `#0D9488` | Primary button fill (white text) |
| `--slate` | `#8892B0` | Dot grid, secondary chart line |
| placeholder | `#FBBF24` | **Mockup only**: the dashed tag for missing content. Never ships. |

Rules:
- Teal is the only accent. Don't add new hues; status colours (error/success) get added only when forms need them.
- Teal text on dark always uses `--teal-hi`, not `--teal`.
- **One dark theme.** The header is dark glass (`rgba(30,33,36,.55)` + `backdrop-filter: blur(14px)`), not the old near-white bar.

## Typography (2 families + 1 for numbers)
| Role | Font | Size / weight |
|---|---|---|
| Display (hero) | Poppins | `clamp(48px, 8vw, 96px)` / 700, letter-spacing −2.4px, line-height .98 |
| Section heading | Poppins | `clamp(34px, 4.2vw, 52px)` / 700, letter-spacing −1px |
| Card / step title | Poppins | 22–32px / 700 |
| Body | DM Sans | 16px / 400, line-height 1.6 |
| Nav, eyebrow, caption | DM Sans | 12–13px / 600, uppercase, letter-spacing 0.33–1.2px |
| Numbers, specs, data, HUD | JetBrains Mono | 13–56px / 500 |

Lato, Inter and ProstoOne from the old site are **dropped**.

## Spacing
4px base. The scale is 8 · 12 · 16 · 20 · 24 · 32 · 48 · 56 · 64 · 80.
- Section padding: 120px desktop, 88px tablet and mobile.
- Container: max 1216px, side padding 32 / 24 / 16px (desktop / tablet / mobile).

## Shape
| Element | Radius |
|---|---|
| Surfaces, cards, images, panels, inputs | **0px** |
| Buttons (large) | **2px** |
| Chips, tags, round icon buttons, slider thumbs | **pill / circle** |

The old asymmetric `0 6px 6px 0` radius is dropped.

## Depth
- Elevation comes from colour (`--canvas` → `--raised`) plus a 1px `--line` border. There's no shadow ladder.
- Primary button shadow: `rgba(19,78,74,.3) 0 10px 15px -3px, rgba(19,78,74,.3) 0 4px 6px -4px`.
- Hover glow (the single "wow" effect, used consistently): `0 0 40px rgba(20,184,166,.18)` plus a teal border.

## Motion
- Easing: `cubic-bezier(.2,.8,.2,1)` everywhere. Durations: 200ms (hover), 500–800ms (reveals), up to 1.8s (gauges, timeline lines).
- **Content is visible by default.** JavaScript only adds the entrance effect (`.js .reveal`), so there's never a blank hero.
- `prefers-reduced-motion`: all animation stops, and scroll-driven pieces only move with scroll.
- **Signature effects (keep this list short):**
  1. Gait trace line drawing down the left edge with scroll (≥1100px).
  2. Hero "Live gait analysis" HUD: a walking figure, joint angles and scrolling curves, labelled ILLUSTRATIVE.
  3. Product tour: a sticky exoskeleton with hotspots that light up per step.
  4. "Recovery in motion": a scroll-driven **3D** walker in an exoskeleton (React Three Fiber) whose assist rings fade from week 1 to week 8. Drag to rotate on desktop.
  5. Cursor-following glow on condition cards.

## Components (see the mockup for the reference implementation)
| Component | Spec |
|---|---|
| `.btn-primary` | 52px tall, 0 28px padding, `--teal-btn` fill, white DM Sans 600 14px; hover goes to `--teal` + glow + lift 1px |
| `.btn-ghost` | Same size, 1px `rgba(255,255,255,.25)` border; hover gives a teal border and text |
| `.chip` | 32px tall pill, `rgba(255,255,255,.06)` fill, optional pulsing `.dot` |
| `.eyebrow` | 12px uppercase teal-hi, with a 24px line before it |
| `.card` | `--raised`, 1px line border, 32px padding, hover border teal + lift 3px + cursor glow |
| `.stat` | Gauge ring + mono value + label + **source line (required)** |
| `.hud` | Dark-teal glass panel, corner brackets, mono readouts |
| Range slider | 4px track filled teal to the value (`--v`), 22px ring thumb |
| Header | 72px, dark glass, fixed; nav in uppercase DM Sans 13px, collapses to a burger below 1100px |

## Breakpoints
| Width | Changes |
|---|---|
| ≤1100px | Nav becomes a burger; HUD and gait trace are hidden; footer becomes 2 columns |
| ≤900px | Grids go to 1 column; the product tour stage sticks on top; the recovery stage moves above the copy |
| ≤560px | Hero copy sits at the bottom over a vertical gradient; buttons are full-width; condition cards stack |
