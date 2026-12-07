<!--
SOURCE RECORD: do not edit.
The design.md the client extracted from https://www.strydex.tech/ and supplied on 2026-12-04.
It describes the OLD site. The approved rules for the redesign live in ../02-design-system.md.
-->
---
version: alpha
name: Strydex
description: |
  STRYDEX's design system embodies a forward-thinking, human-centered approach
  rooted in innovation and trust. The visual language combines deep, grounded
  tones with vibrant teal accents, creating a sophisticated yet accessible
  interface that reflects the brand's mission to democratize advanced
  rehabilitation technology. The aesthetic balances technical precision—evident
  in sharp edges and clean typography—with warmth conveyed through gradient
  overlays and carefully composed imagery. Dark, muted canvas backgrounds ensure
  content remains the focus while reducing visual fatigue, while the primary
  teal (#14B8A6) punctuates key interactions and calls-to-action with energy and
  optimism. Extensive use of radial and linear gradients layered over
  photography creates depth and atmosphere without introducing visual clutter,
  grounding the high-tech product in human context.
source:
  url: "https://www.strydex.tech/"
  pagesAnalyzed: 1
  extractedAt: 2026-12-04
  tokensMeasured: true
colors:
  primary: "#14B8A6"
  accent: "#8892B0"
  link: "#6B7280"
  canvas: "#292C2F"
  on-primary: "#222222"
  ink: "#FFFFFF"
  body: "#E5E7EB"
  muted: "#D9D9D9"
  faint: "#9CA3AF"
  accent-1: "#2DD4BF"
  accent-2: "#0F766E"
  accent-3: "#4B5563"
  accent-4: "#374151"
typography:
  display-xxl:
    fontFamily: Poppins-Regular
    fontSize: 96px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -2.4px
  display-xl:
    fontFamily: ProstoOne-Regular
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0px
  display-lg:
    fontFamily: Poppins-Regular
    fontSize: 41.6px
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: 0px
  heading-md:
    fontFamily: Poppins-Regular
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0px
  heading-sm:
    fontFamily: Poppins-Regular
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.56
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.63
    letterSpacing: 0px
  body-sm:
    fontFamily: Lato-Bold
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: 0px
  body-sm-loose:
    fontFamily: Lato-Bold
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.63
    letterSpacing: 0px
  body-sm-strong:
    fontFamily: Lato-Bold
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0px
  body-xs:
    fontFamily: Lato-Bold
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0.6px
    textTransform: uppercase
  nav:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0.33px
    textTransform: uppercase
  button:
    fontFamily: Lato-Bold
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0px
  label-md:
    fontFamily: Lato-Bold
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  label-sm:
    fontFamily: Lato-Bold
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0px
  caption:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: 1.2px
    textTransform: uppercase
rounded:
  none: 0px
spacing:
  xxs: 8px
  xs: 12px
  sm: 16px
  md: 20px
  lg: 24px
  xl: 32px
  xxl: 48px
  xxxl: 56px
  section: 64px
  band: 80px
borderWidths:
  thin: 1px
shadows:
  sm: "rgba(19, 78, 74, 0.3) 0px 10px 15px -3px, rgba(19, 78, 74, 0.3) 0px 4px 6px -4px"
elevationStrategy: single-tier
themes:
  derived: light   # the other theme is the site's measured palette
  light:
    bg: "#F9FDFC"
    surface: "#EFF3F2"
    surfaceRaised: "#E8EBEA"
    text: "#111918"
    textMuted: "#686E6E"
    border: "#D6DAD9"
    accent: "#0E8174"
    accentFg: "#FFFFFF"
    focusRing: "#109385"
    elevation: shadow
  dark:
    bg: "#292C2F"
    surface: "#282B2E"
    surfaceRaised: "#393C3F"
    text: "#FFFFFF"
    textMuted: "#E5E7EB"
    border: "#434548"
    accent: "#14B8A6"
    accentFg: "#0B0B0C"
    focusRing: "#14B8A6"
    elevation: "border+surface"
gradients:
  - context: hero
    kind: radial
    value: "radial-gradient(circle, rgb(136, 146, 176) 1.5px, rgba(0, 0, 0, 0) 1.5px)"
  - context: hero
    kind: linear
    value: "linear-gradient(to right, rgba(12, 45, 48, 0.95) 0%, rgba(12, 45, 48, 0.88) 25%, rgba(16, 60, 64, 0.72) 45%, rgba(20, 75, 80, 0.45) 65%, rgba(24, 90, 96, 0.15) 85%, rgba(0, 0, 0, 0) 100%)"
  - context: section
    kind: linear
    value: "linear-gradient(to right, rgb(255, 255, 255), rgb(255, 255, 255), rgb(153, 246, 228))"
  - context: section
    kind: linear
    value: "linear-gradient(to top, rgb(41, 44, 47) 0%, rgba(0, 0, 0, 0) 100%)"
  - context: section
    kind: linear
    value: "linear-gradient(to right, rgb(41, 44, 47), rgba(19, 78, 74, 0.2), rgb(41, 44, 47))"
components:
  button-filled:
    textColor: "{colors.ink}"
    height: 52px
    padding: "16px 32px 16px 32px"
    fontSize: 14px
    boxShadow: "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(19, 78, 74, 0.3) 0px 10px 15px -3px, rgba(19, 78, 74, 0.3) 0px 4px 6px -4px"
    fontFamily: "DM Sans"
    fontWeight: 600
    lineHeight: 1.43
    rounded: 2px
    backgroundColor: "rgb(13, 148, 136)"
  button-filled-sm:
    typography: "{typography.caption}"
    textColor: "{colors.ink}"
    height: 32px
    padding: "8px 20px 8px 20px"
    rounded: 9999px
    backgroundColor: "rgb(13, 148, 136)"
  button-primary:
    typography: "{typography.button}"
    textColor: "{colors.ink}"
    height: 50px
    padding: "12px 24px 12px 24px"
    backgroundColor: "{colors.primary}"
  button-icon:
    textColor: "{colors.ink}"
    height: 40px
    fontSize: 16px
    fontFamily: ui-sans-serif
    fontWeight: 400
    lineHeight: 1.5
  navigation:
    textColor: "{colors.ink}"
    height: 76px
    fontSize: 16px
    fontFamily: ui-sans-serif
    fontWeight: 400
    lineHeight: 1.5
    backgroundColor: "rgba(255, 255, 255, 0.97)"
  footer:
    typography: "{typography.label-md}"
    textColor: "{colors.muted}"
    border: "1px solid rgba(255, 255, 255, 0.1)"
    backgroundColor: "{colors.canvas}"
  link:
    textColor: "{colors.ink}"
    padding: "16px 20px 16px 20px"
    fontSize: 16px
    fontFamily: ui-sans-serif
    fontWeight: 400
    lineHeight: 1.5
    rounded: 6px
    backgroundColor: "rgba(20, 184, 166, 0.9)"
  link-sm:
    textColor: "{colors.muted}"
    fontSize: 18px
    fontFamily: Lato-Bold
    fontWeight: 400
    lineHeight: 1.56
    rounded: 9999px
    backgroundColor: "rgba(255, 255, 255, 0.05)"
states:
  other-hover:
    target: other
    state: hover
    borderColor: "rgba(96, 165, 250, 0.5)"
  other-focus:
    target: other
    state: focus
    borderColor: transparent
  other-disabled:
    target: other
    state: disabled
    opacity: 0.7
breakpoints:
  - width: 375
    containerWidth: 343
    gridColumns: 2
    navLinksVisible: 1
    menuToggleVisible: true
    headingPx: 48
    bodyPx: 16
    sectionPaddingX: 16
  - width: 768
    containerWidth: 720
    gridColumns: 2
    navLinksVisible: 7
    menuToggleVisible: false
    headingPx: 72
    bodyPx: 16
    sectionPaddingX: 24
  - width: 1024
    containerWidth: 960
    gridColumns: 2
    navLinksVisible: 7
    menuToggleVisible: false
    headingPx: 96
    bodyPx: 16
    sectionPaddingX: 32
  - width: 1280
    containerWidth: 1216
    gridColumns: 2
    navLinksVisible: 7
    menuToggleVisible: false
    headingPx: 96
    bodyPx: 16
    sectionPaddingX: 32
  - width: 1440
    containerWidth: 1336
    gridColumns: 2
    navLinksVisible: 7
    menuToggleVisible: false
    headingPx: 96
    bodyPx: 16
    sectionPaddingX: 32
coverage:
  statesFound: 43
  gradientsFound: 5
  rolesUnassigned: 4
  archetypesUnnamed: 0
  archetypesDetected: 0
  responsiveMeasured: true
  stylesheetsBlocked: true
  semanticRampDeclared: false
---

# Design System Inspired by STRYDEX

## 1. Visual Theme & Atmosphere

STRYDEX's design system embodies a forward-thinking, human-centered approach rooted in innovation and trust. The visual language combines deep, grounded tones with vibrant teal accents, creating a sophisticated yet accessible interface that reflects the brand's mission to democratize advanced rehabilitation technology. The aesthetic balances technical precision—evident in sharp edges and clean typography—with warmth conveyed through gradient overlays and carefully composed imagery. Dark, muted canvas backgrounds ensure content remains the focus while reducing visual fatigue, while the primary teal (`{colors.primary}` — `#14B8A6`) punctuates key interactions and calls-to-action with energy and optimism. Extensive use of radial and linear gradients layered over photography creates depth and atmosphere without introducing visual clutter, grounding the high-tech product in human context.

**Key Characteristics**

- Deep, neutral canvas (`{colors.canvas}` — `#292C2F`) establishing a modern, professional baseline
- Vibrant teal primary accent (`{colors.primary}` — `#14B8A6`) driving brand recognition and CTAs
- Sharp, geometric edge treatments with minimal radius except on small interactive elements
- Sophisticated gradient overlays (radial dot patterns, directional fades) adding dimensional richness
- High-contrast ink and body text (`{colors.ink}` — `#FFFFFF`, `{colors.body}` — `#E5E7EB`) ensuring readability
- Warm, human photography paired with cool colour blocking and technical typography
- Single, carefully applied shadow system for subtle elevation on key components

## 2. Color Palette & Roles

### Primary
- **Primary / Brand** (`{colors.primary}` — `#14B8A6`): Primary call-to-action fills, active states, link accents, and brand identity markers. Used on buttons, interactive surfaces, and emphasis elements.

### Accent Colors
- **Accent** (`{colors.accent}` — `#8892B0`): Secondary accent applied to hero bands and decorative elements; a cool gray-blue providing visual hierarchy beneath the primary teal.
- **Accent Decorative 1** (`{colors.accent-1}` — `#2DD4BF`): Bright cyan variant with no assigned role; employed as a decorative gradient endpoint or highlight.
- **Accent Decorative 2** (`{colors.accent-2}` — `#0F766E`): Deep teal with no assigned role; used as a decorative accent or shadow tone in gradient compositions.
- **Accent Decorative 3** (`{colors.accent-3}` — `#4B5563`): Cool dark gray; a decorative secondary tone appearing in gradient and overlay contexts.
- **Accent Decorative 4** (`{colors.accent-4}` — `#374151`): Charcoal variant with no assigned role; decorative use in layered depth effects.

### Interactive
- **Link** (`{colors.link}` — `#6B7280`): Inline hyperlink text colour, applied to body-copy links in navigation and content areas.

### Neutral Scale
- **Canvas** (`{colors.canvas}` — `#292C2F`): Default page background; the foundational surface for all content. Dark, reduces fatigue, ensures text legibility.
- **Ink** (`{colors.ink}` — `#FFFFFF`): Primary heading and display text colour. Maximum contrast against canvas for accessibility and visual hierarchy.
- **Body** (`{colors.body}` — `#E5E7EB`): Body copy and secondary headings. High contrast, slightly desaturated white for extended reading comfort.
- **Muted** (`{colors.muted}` — `#D9D9D9`): Captions, fine-print, and secondary metadata. Reduced prominence without sacrificing accessibility.
- **Faint** (`{colors.faint}` — `#9CA3AF`): Tertiary text, placeholder copy, and disabled states. Lowest contrast in readable range.

### Surface & Borders
- **On Primary** (`{colors.on-primary}` — `#222222`): Text colour applied over primary (`#14B8A6`) surfaces, ensuring strong contrast and legibility on brand-coloured backgrounds.

## 3. Typography Rules

### Font Family

**Primary Display:** Poppins (weight 700, sans-serif fallback: `Poppins, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)  
**Secondary Display:** ProstoOne (weight 700, sans-serif fallback: `ProstoOne, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)  
**Body & Labels:** Lato (weight 400–700, sans-serif fallback: `Lato, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)  
**UI / Navigation:** DM Sans (weight 600, sans-serif fallback: `"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)  
**Supplementary:** Inter (weight 400, sans-serif fallback: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|---|---|---|---|---|---|---|
| `{typography.display-xxl}` | Poppins | 96px | 700 | 1.0 | -2.4px | Hero / flagship headline; extreme tracking compression for impact |
| `{typography.display-lg}` | Poppins | 41.6px | 700 | 0.96 | 0px | Secondary display; large section headings |
| `{typography.display-xl}` | ProstoOne | 44px | 700 | 1.0 | 0px | Alternate display scale; distinctive serif-influenced style |
| `{typography.heading-md}` | Poppins | 30px | 700 | 1.2 | 0px | Subsection headers; product features |
| `{typography.heading-sm}` | Poppins | 18px | 600 | 1.56 | 0px | Card titles, section breaks, navigation labels |
| `{typography.body-lg}` | DM Sans | 16px | 600 | 1.5 | 0px | Prominent body text, feature descriptions |
| `{typography.body-md}` | DM Sans | 15px | 400 | 1.63 | 0px | Standard paragraph text; comfortable reading length |
| `{typography.body-sm-loose}` | Lato | 14px | 400 | 1.63 | 0px | Body copy with generous line spacing for accessibility |
| `{typography.body-sm}` | Lato | 14px | 400 | 1.43 | 0px | Compact body text; inline links in prose |
| `{typography.body-sm-strong}` | Lato | 14px | 500 | 1.43 | 0px | Emphasized body text without full boldness |
| `{typography.button}` | Lato | 16px | 700 | 1.5 | 0px | Button label text; primary interaction affordance |
| `{typography.label-md}` | Lato | 16px | 400 | 1.5 | 0px | Form input labels, helper text |
| `{typography.label-sm}` | Lato | 12px | 400 | 1.33 | 0px | Compact form label; small control text |
| `{typography.caption}` | DM Sans | 12px | 600 | 1.33 | 1.2px | Uppercase micro-text; bylines, photo credits, metadata |
| `{typography.body-xs}` | Lato | 12px | 400 | 1.33 | 0.6px | Extra-small uppercase text; footnotes, disclaimers |
| `{typography.nav}` | DM Sans | 13px | 600 | 1.5 | 0.33px | Navigation link text; uppercase with tight letter-spacing |

### Principles

- **Optical Sizing & Hierarchy:** Display scales employ negative letter-spacing (`-2.4px` on `display-xxl`, `0px` on `display-lg`) to create visual rhythm and compress the grandest scales for impact. Body copy maintains positive tracking for comfort and flow.
- **Contrast & Legibility:** All text colours are tested against `{colors.canvas}` (`#292C2F`) for WCAG AA compliance. Primary text (`{colors.ink}`) is pure white; secondary copy (`{colors.body}`) is desaturated to reduce eye strain on dark backgrounds.
- **Font Pairing Strategy:** Poppins (geometric, modern) dominates headings and UI; Lato (warm, humanist) anchors body and form text; DM Sans (technical, uppercase) is reserved for navigation and captions, reinforcing information hierarchy.
- **Line-Height Ratios:** Display uses tight 1.0–0.96 ratios to minimize whitespace in large scales; body settles at 1.43–1.63 for comfortable scanning and reading flow.

## 4. Component Stylings

### Buttons

#### Primary Button
- **Background:** `{colors.primary}` (`#14B8A6`)
- **Text:** `{colors.ink}` (`#FFFFFF`), `{typography.button}` (16px, 700 weight)
- **Padding:** `12px 24px` (`{spacing.sm}` horizontal, `{spacing.xxs}` vertical)
- **Height:** 50px
- **Border Radius:** `0px 6px 6px 0px` (sharp top-left, rounded elsewhere; unique asymmetric treatment)
- **Border:** None
- **Shadow:** None
- **Hover State:** Darken to `#0D9488` or apply opacity shift; transform and box-shadow applied per interaction data
- **Active State:** Confirm solid `#14B8A6` with potential opacity bump

#### Filled Button (Medium)
- **Background:** `#0D9488` (darker teal variant)
- **Text:** `{colors.ink}` (`#FFFFFF`), `{typography.body-sm}` (14px, 600 weight)
- **Padding:** `16px 32px`
- **Height:** 52px
- **Border Radius:** `2px`
- **Border:** None
- **Shadow:** `{shadow.sm}` (`rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(19, 78, 74, 0.3) 0px 10px 15px -3px, rgba(19, 78, 74, 0.3) 0px 4px 6px -4px`)
- **Hover State:** Transition to `rgba(255, 255, 255, 0.15)` background overlay or `#115E59`
- **Active State:** Confirm `#0D9488`

#### Filled Small Button (Pill)
- **Background:** `#0D9488`
- **Text:** `{colors.ink}` (`#FFFFFF`), `{typography.body-xs}` (12px, 600 weight)
- **Padding:** `8px 20px`
- **Height:** 32px
- **Border Radius:** `9999px` (full pill shape)
- **Border:** None
- **Shadow:** None
- **Hover State:** Lighten to `#2DD4BF` or darken to `#0F766E`
- **Active State:** Maintain primary shade

#### Icon Button
- **Background:** Transparent (`rgba(0, 0, 0, 0)`)
- **Text:** `{colors.ink}` (`#FFFFFF`)
- **Padding:** `0px` (icon-only)
- **Height & Width:** 40px
- **Border Radius:** `0px` (sharp corners)
- **Border:** None
- **Shadow:** None
- **Hover State:** Apply `rgba(255, 255, 255, 0.1)` background or similar overlay

### Cards & Containers

#### Link Card
- **Background:** `rgba(20, 184, 166, 0.9)` (semi-opaque teal)
- **Text:** `{colors.body}` (`#E5E7EB`), `{typography.body-md}` (15px, 400 weight)
- **Padding:** `16px 20px`
- **Height:** 72px (minimum; flexible)
- **Border Radius:** `6px`
- **Border:** None
- **Shadow:** None
- **Hover State:** Lighten to `rgba(45, 212, 191, 1)` or add `rgba(255, 255, 255, 0.1)` overlay
- **Active State:** Darken to `#0D9488`

#### Small Link Card
- **Background:** `rgba(255, 255, 255, 0.05)` (subtle surface)
- **Text:** `{colors.muted}` (`#D9D9D9`), `{typography.body-sm}` (12px or 18px depending on context)
- **Padding:** `0px` (icon-only or minimal)
- **Height & Width:** 40px (square)
- **Border Radius:** `9999px` (pill/circle)
- **Border:** None
- **Shadow:** None
- **Hover State:** Increase background opacity to `rgba(255, 255, 255, 0.15)` or shift to `rgba(255, 255, 255, 0.6)`

### Inputs & Forms

#### Text Input (Medium)
- **Background:** `{colors.canvas}` (`#292C2F`) or transparent with border
- **Text:** `{colors.body}` (`#E5E7EB`), `{typography.label-md}` (16px, 400 weight)
- **Placeholder:** `{colors.faint}` (`#9CA3AF`)
- **Padding:** Inferred from label pattern; typically `{spacing.sm}` (`16px`) horizontal
- **Border:** `1px solid {colors.hairline}` (thin stroke) or semantic border colour
- **Border Radius:** Likely `6px` or component-specific (not explicitly measured)
- **Shadow:** None (baseline)
- **Focus State:** Border colour shift to `{colors.primary}` (`#2DD4BF` or `#14B8A6`); optional ring effect `transparent solid 2px`
- **Disabled State:** Opacity `0.7`

#### Label
- **Text:** `{colors.body}` (`#E5E7EB`), `{typography.label-sm}` (12px, 400 weight)
- **Margin:** Typically `{spacing.xs}` (`12px`) below label to input

### Navigation

#### Header Navigation
- **Background:** `rgba(255, 255, 255, 0.97)` (near-white, semi-transparent)
- **Height:** 76px
- **Padding:** Symmetric; likely `{spacing.lg}` (`24px`) horizontal
- **Text:** `{colors.link}` (`#6B7280`) or similar dark tone, `{typography.nav}` (13px, 600 weight, uppercase, `0.33px` letter-spacing)
- **Border Radius:** `0px`
- **Border:** None (or subtle bottom border)
- **Logo / Brand Mark:** Positioned top-left; `STRYDEX` wordmark in bold italic

#### Navigation Links (Inline)
- **Default:** `{colors.link}` (`#6B7280`), `{typography.nav}` (13px, 600 weight)
- **Hover:** Colour shift (likely to `{colors.primary}` or darker shade); underline or opacity increase
- **Active:** Underline with `{colors.primary}` (`#14B8A6`), possibly bold

### Footer

#### Footer Container
- **Background:** `{colors.canvas}` (`#292C2F`)
- **Height:** 738px (measured; flexible content-based layout)
- **Padding:** `0px` (inferred; layout driven by grid)
- **Border:** `1px solid rgba(255, 255, 255, 0.1)` (subtle top border)
- **Text:** `{colors.muted}` (`#D9D9D9`), `{typography.body-sm}` (14px, 400 weight)
- **Link:** `{colors.link}` (`#6B7280`) or `{colors.primary}` (`#14B8A6`)

## 5. Layout Principles

### Spacing System

Base unit: **4px**. All spacing values are multiples of 4px, ensuring harmony across components and layouts.

| Token | Size | Usage Context |
|---|---|---|
| `{spacing.xxs}` | 8px | Tight internal padding (button text to edge, compact field spacing) |
| `{spacing.xs}` | 12px | Form labels, small component gaps, tight margins |
| `{spacing.sm}` | 16px | Standard padding for buttons, inputs, card interiors |
| `{spacing.md}` | 20px | Medium component margins, section dividers |
| `{spacing.lg}` | 24px | Generous padding on larger containers, navigation spacing |
| `{spacing.xl}` | 32px | Large section margins, container padding |
| `{spacing.xxl}` | 48px | Major section breaks, hero padding |
| `{spacing.xxxl}` | 56px | Large band spacing, feature section gutters |
| `{spacing.section}` | 64px | Full-width section padding and margins |
| `{spacing.band}` | 80px | Hero band and full-screen section spacing |

### Grid & Container

- **Desktop (1024px+):** Max-content width **1216px** (`{spacing.section}` + content + `{spacing.section}`). 2-column layout grid for feature sections and content blocks.
- **Tablet (768px):** Content column **720px**. Padding-left and padding-right **24px** (`{spacing.lg}`). Same 2-column grid adapts; some columns may stack.
- **Mobile (375px):** Content column **343px** (full viewport minus `{spacing.lg}` × 2). Padding **16px** (`{spacing.sm}`). Single-column layout dominates; 2-column grids collapse to 1.

### Whitespace Philosophy

Whitespace is intentional and generous, reflecting confidence in the product and respect for the user's cognitive load. Hero sections employ large `{spacing.band}` (`80px`) vertical padding to anchor primary messaging. Feature sections breathe with `{spacing.section}` (`64px`) margins. Component-level breathing (button padding, field spacing) uses smaller increments (`{spacing.xxs}` to `{spacing.md}`) to maintain density without clutter. Gradient overlays and photography reduce perceived whitespace while maintaining visual hierarchy.

### Border Radius Scale

| Token | Size | Component Roles |
|---|---|---|
| `{rounded.none}` | 0px | Buttons (primary, filled), images, section backgrounds, most large containers |

**System Notes:** The design system employs primarily sharp corners (`0px`) with selective rounding on small interactive pills and cards (`9999px` for full pill shapes on small buttons and icon containers, `6px` for card surfaces). The asymmetric button (`0px 6px 6px 0px`) is unique and intentional, breaking the sharp/pill binary to signal a distinctive interaction.

### Border Widths

| Token | Width | Usage |
|---|---|---|
| thin | 1px | Input fields, footer top border, subtle dividers |

## 6. Depth & Elevation

### Shadow Strategy

| Level | CSS Value | Use |
|---|---|---|
| sm (subtle lift) | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(19, 78, 74, 0.3) 0px 10px 15px -3px, rgba(19, 78, 74, 0.3) 0px 4px 6px -4px` | Filled medium button; primary CTA surfaces requiring subtle depth. The teal-tinted shadow (`rgba(19, 78, 74, 0.3)`) ties shadow colour to brand accent for visual cohesion. |
| flat | None | Most components; emphasis on colour blocking and border treatments instead of shadow. |

**Philosophy:** The design system employs a **single-tier, colour-blocking** approach to depth. Rather than a progressive shadow ladder, elevation is communicated through colour shifts, opacity changes, and border treatments. When shadow does appear, it uses a custom teal-tinted formula (`rgba(19, 78, 74, 0.3)`) tied directly to the brand primary (`{colors.primary}`), ensuring depth feels intentional and on-brand rather than generic. This restraint keeps the interface crisp and performance-conscious while maintaining clear visual hierarchy.

### Opacity Levels

| Value | Usage |
|---|---|
| 0.25 (25%) | Overlay or decorative backgrounds; near-transparent surfaces |
| 0.30 (30%) | Shadow layers; subtle depth |
| 0.59 (59%) | Semi-opaque surfaces; balance between visibility and background bleed-through |
| 0.90 (90%) | Near-opaque navigation header; retains brand surface while allowing slight background peek |

### Z-index / Layering

| Layer | Z-index | Context |
|---|---|---|
| Dropdown / Overlay 1 | 10 | Tooltips, popovers |
| Dropdown / Overlay 2 | 20 | Dropdown menus |
| Dropdown / Overlay 3 | 30 | Modals, side panels |
| Dropdown / Overlay 4 | 50 | Toast notifications, highest-priority overlays |

Layering is minimal and predictable, reserved for modals, dropdowns, and notifications. Most content exists at base z-index (0).

## 7. Do's and Don'ts

### Do

- **Leverage the teal primary (`{colors.primary}` — `#14B8A6`)** to draw attention to CTAs, links, and active states. It's the most recognizable brand signal.
- **Maintain high contrast** between text and background. All text must meet WCAG AA standards against `{colors.canvas}` (`#292C2F`).
- **Use `{spacing.sm}` to `{spacing.md}`** for internal component padding and `{spacing.lg}` to `{spacing.band}`** for section margins to maintain rhythm.
- **Apply sharp corners (`0px` radius)** to most surfaces and buttons. Reserve `9999px` pill shapes for small, secondary interactions only.
- **Stack gradients intentionally.** Use radial dot patterns and directional fades as atmospheric layers behind photography; never layer gradients without purpose.
- **Respect the typographic hierarchy.** Display scales (`display-xxl`, `display-lg`) own the hero; body scales (`body-md`, `body-sm`) own paragraph content. Do not mix scales arbitrarily.
- **Test state changes on all interactive elements.** Hover, focus, and active states must be clear and immediate.
- **Employ opacity shifts and colour transitions** rather than relying solely on shadow for depth communication.

### Don't

- **Do not invent colours outside the extracted palette.** Only use the 13 colours listed in Section 2.
- **Do not apply rounded corners to large buttons or primary surfaces.** The sharp, modern aesthetic is a defining trait; rounding dilutes this.
- **Do not layer multiple shadows.** The single-tier shadow on filled buttons (`{shadow.sm}`) is sufficient; additional shadows create visual noise.
- **Do not mix font families within a single heading or paragraph.** Poppins, Lato, DM Sans, and ProstoOne each have assigned roles; respect them.
- **Do not set line-heights below 1.4 on body text.** Readability suffers on dark backgrounds; comfortable spacing is essential.
- **Do not exceed `{spacing.section}` (`64px`) padding on regular sections or `{spacing.band}` (`80px`) on hero sections** without deliberate intent (e.g., full-screen takeovers).
- **Do not hide interactive elements.** All buttons, links, and inputs must be clearly visible and within standard touch targets (`{spacing.xl}` minimum).
- **Do not apply opacity (`0.3` or lower) to text meant for extended reading.** Reserve low-opacity text for captions, metadata, and UI chrome only.

## 8. Responsive Behavior

### Breakpoints

| Viewport | Content Width | Grid Columns | Nav Visible | Menu Toggle | Display-xxl Size | Body Text Size | Section Padding-X |
|---|---|---|---|---|---|---|---|
| 375px (mobile) | 343px | 2 | Collapsed | Yes | 48px | 16px | 16px (`{spacing.sm}`) |
| 768px (tablet) | 720px | 2 | 7 links | No | 72px | 16px | 24px (`{spacing.lg}`) |
| 1024px (desktop) | 960px | 2 | 7 links | No | 96px | 16px | 32px |
| 1280px+ | 1216px | 2 | 7 links | No | 96px | 16px | 32px |

**Key Breakpoint Events:**
- **375px → 768px:** Navigation collapses into hamburger menu; display heading shrinks from 48px to 72px; section padding increases from `{spacing.sm}` to `{spacing.lg}`.
- **768px → 1024px:** Display heading expands to full 96px; content column grows from 720px to 960px; padding increases to 32px.
- **1024px+:** Stabilized at max-content width 1216px; all large screens render identically.

### Touch Targets

- **Minimum height:** `{spacing.xl}` (32px) for small buttons, 50px+ for primary buttons.
- **Minimum width:** `{spacing.xl}` (32px) for icon buttons, 100px+ for label buttons.
- **Padding around interactive elements:** `{spacing.xs}` to `{spacing.sm}` (`12px`–`16px`) to prevent accidental overlaps.
- **Link & button spacing:** Separated by at least `{spacing.sm}` (`16px`) to avoid mis-taps on small screens.

### Collapsing Strategy

- **Navigation:** At 768px and below, inline nav links collapse into a hamburger menu icon. Menu toggle appears; horizontal nav list hides.
- **Display Headings:** Scale down from 96px (`display-xxl`) on desktop to 72px at tablet (768px) to 48px on mobile (375px), respecting viewport width.
- **Grid Layouts:** 2-column layouts remain stable across all breakpoints; individual columns may narrow but do not collapse to 1 without deliberate layout override (feature grids stay 2-col even on mobile).
- **Section Padding:** Horizontal padding scales from `{spacing.sm}` (16px) on mobile to `{spacing.lg}` (24px) on tablet to 32px on desktop, maintaining visual margins without overwhelming small screens.
- **Button Widths:** Buttons scale to fit container width on mobile (up to 100% with internal padding maintained). On desktop, fixed widths (e.g., 394px) apply.

## 9. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA:** Primary (`#14B8A6`) — use on main buttons, active states, and brand highlights.
- **Secondary CTA:** Filled Button (`#0D9488`) — darker teal variant for secondary actions or reduced emphasis.
- **Background / Canvas:** Canvas (`#292C2F`) — dark, neutral base for all pages.
- **Heading Text:** Ink (`#FFFFFF`) — pure white for display and large headings; maximum contrast.
- **Body Text:** Body (`#E5E7EB`) — desaturated white for paragraph copy and secondary info.
- **Muted / Captions:** Muted (`#D9D9D9`) — fine-print, metadata, and reduced-emphasis text.
- **Links:** Link (`#6B7280`) — inline hyperlinks in body copy (can transition to primary on hover).
- **On Primary:** On Primary (`#222222`) — text colour on top of teal (`#14B8A6`) surfaces.

### Iteration Guide

1. **Colour Blocking Over Shadows:** Communicate depth through colour shifts and opacity layers, not shadow stacks. Use `{shadow.sm}` sparingly on medium buttons only.

2. **Typography Hierarchy is Strict:** Display (`display-xxl` = 96px, `display-lg` = 41.6px, `display-xl` = 44px) rules large sections. Headings (`heading-md`, `heading-sm`) own subsections. Body (`body-md`, `body-sm`, `body-lg`) owns paragraph text. Respect these roles; do not mix scales.

3. **Spacing is Modular:** Base unit 4px. Use `{spacing.sm}` (16px) for component padding, `{spacing.lg}` (24px)–`{spacing.band}` (80px) for section margins. Never arbitrary pixel values.

4. **Buttons Are Sharp (Mostly):** Primary and filled buttons use `0px` or asymmetric radius (`0px 6px 6px 0px`). Only small pill buttons and icon containers round to `9999px`. This contrast is intentional; preserve it.

5. **Teal Is the Brand Signal:** Every use of `{colors.primary}` (`#14B8A6`) reinforces recognition. Reserve it for CTAs, active states, and emphasis. Do not dilute with overuse.

6. **Responsive Grid:** 2-column layout is stable across all breakpoints. Adjust column widths and section padding per breakpoint table (Section 8) but do not change column count unless explicitly required.

7. **Opacity & Transparency Are Measured:** Use provided opacity levels (0.25, 0.30, 0.59, 0.90) for overlays and reduced-prominence elements. Gradients employ these same opacity values in stacked layers.

8. **State Changes Are Meaningful:** Hover, focus, and active states use colour shifts (`rgba(255, 255, 255, 0.1)` overlays, shade darkening, etc.) and optional opacity bumps (`0.9`). No hover state may exceed `1.0` opacity.

9. **Touch Targets Meet Accessibility:** Minimum 32px height for small buttons, 50px+ for primary buttons. Spacing between interactive elements is `{spacing.sm}` or greater.

10. **Font Families Have Roles:** Poppins (display), ProstoOne (alternate display), Lato (body/form), DM Sans (UI/nav). Never cross roles; this preserves visual hierarchy and brand consistency.

## 10. Known Gaps

- **Interaction States:** While hover, focus, and active state data was extracted, specific implementation timing (transitions, durations) was not captured. Assume all state changes are instantaneous or use a standard 200ms ease-out transition unless prototype evidence suggests otherwise.
- **Error / Success / Warning States:** No semantic status colours (error red, success green, warning yellow) were observed in the extracted palette. The site does not expose a formal error/success/warning ramp. Add these states only if UX requirements explicitly demand them, using new colour tokens outside this documented system.
- **Semantic / Decorative Ambiguity:** Four extracted colours (`{colors.accent-1}`, `{colors.accent-2}`, `{colors.accent-3}`, `{colors.accent-4}`) had no measurable, assigned role in the UI. They appear in gradient compositions and overlay contexts. Their exact use case is decorative or future-use; treat them as flexible endpoints for gradients rather than fixed semantic roles.
- **Dark Mode / Theme Variants:** Only a single theme (light navigation header on dark canvas) was measured. No dark-mode variant exists in the extraction. If dark-mode support is required, create inverse tokens explicitly rather than deriving them mathematically.
- **Micro-interactions & Animations:** Animation timings, easing functions, and keyframe sequences were not extracted. Hover and active states exist but lack velocity data. Recommend adding animation specs (e.g., "primary buttons fade-in with 200ms ease-out on hover") in a companion micro-interactions document.
- **Form Validation UI:** Input focus and disabled states were partially captured. Full validation styling (error outlines, success checkmarks, warning icons) is not documented. Add these component variants if form submissions or error handling are featured prominently.
- **Cross-Origin Stylesheets:** Some stylesheets may have been blocked due to CORS restrictions, so advanced CSS properties (custom properties, CSS grids, complex selectors) may not be fully captured. The extracted tokens represent the measureable, in-DOM applied styles only.
- **Surfaces Behind Authentication:** No logged-in or restricted pages were analysed. Dashboard, account settings, and gated content areas are not included in this design system extraction.
- **Hover / Focus / Active Variants on All Components:** Only components present on the analysed landing page were extracted. Additional component types (tabs, accordions, breadcrumbs, tooltips) may exist elsewhere on the site and are not documented here.

---

**Document Generated:** This design system is a snapshot of https://www.strydex.tech/ as of extraction. Future site updates may necessitate revision. For questions or clarifications, refer to the AI coding assistant tooling or design collaboration platform housing this document.
