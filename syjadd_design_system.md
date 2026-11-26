---
name: "SYJADD — Earth & Water"
description: "A warm, humane, eco-conscious design system for SYJADD, a Togolese nonprofit advancing clean water, sanitation, and emergency relief."
---

## Overview

SYJADD's digital presence embodies warmth, human dignity, and grounded stewardship. Designed for donors, institutional partners, and community members across Togo and internationally, the visual language pairs unhurried editorial serif typography with earthy mineral greens, sun-baked clay, and breathable cream surfaces. Every layout prioritizes clarity, calm whitespace, and respectful photography that celebrates community strength rather than pity.

## Colors

The palette is strictly anchored in organic, mid-saturation earth and foliage tones. **Sandstone Cream** (`#F7F1E3`) and **Linen** (`#FBF8F1`) form warm, paper-like surfaces that never feel sterile or harsh. **Forest Green** (`#2F6B4F`) and **Deep Canopy** (`#1F4A37`) ground brand identity, navigation, and headings, while **Sage Mist** (`#CFE0C8`) provides calm alternating section bands.

Accents are used sparingly (~10% of the viewport): **Terracotta Clay** (`#A9552A`) is reserved for primary donation calls to action, **Lagoon Teal** (`#256D7E`) marks water-specific details, **Harvest Sun** (`#E3AC45`) highlights impact figures, and **Fresh Leaf** (`#7FA65A`) accents subtle organic illustrations.

```yaml
colors:
  sandstone-cream: "#F7F1E3"
  linen: "#FBF8F1"
  forest-green: "#2F6B4F"
  on-forest-green: "#FBF8F1"
  deep-canopy: "#1F4A37"
  on-deep-canopy: "#FBF8F1"
  sage-mist: "#CFE0C8"
  on-sage-mist: "#1F4A37"
  charcoal-bark: "#2E2F2C"
  stone-gray: "#5F5E57"
  pebble: "#D9D5CA"
  terracotta-clay: "#A9552A"
  on-terracotta-clay: "#FBF8F1"
  lagoon-teal: "#256D7E"
  on-lagoon-teal: "#FBF8F1"
  harvest-sun: "#E3AC45"
  on-harvest-sun: "#1F4A37"
  fresh-leaf: "#7FA65A"
  light:
    surface: "#F7F1E3"
    on-surface: "#2E2F2C"
    surface-container: "#FBF8F1"
    on-surface-variant: "#5F5E57"
    primary: "#2F6B4F"
    on-primary: "#FBF8F1"
    secondary: "#A9552A"
    on-secondary: "#FBF8F1"
    outline: "#D9D5CA"
```

## Typography

Headings use **Fraunces**, an expressive, soft-serif typeface that brings human warmth and editorial authority to headlines and impact stories. Body copy and interface controls use **Inter** at a generous **18px** (`body-lg`) with open line height (`30px`) for effortless reading across desktop and mobile viewports.

Icons: Inline SVG (thin 1.5px–1.75px stroke line icons in Forest Green or Lagoon Teal; no icon fonts or emojis).

```yaml
typography:
  display-lg:
    fontFamily: "Fraunces"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Fraunces"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Fraunces"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Fraunces"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.2px
```

## Layout & Spacing

The homepage uses a centered `1200px` max-width container with generous horizontal padding (`24px` on mobile, `32px` on tablet/desktop) and alternating full-bleed background bands (**Sandstone Cream**, **Sage Mist**, **Forest Green**, **Deep Canopy**). A strict `8px` spacing scale governs all internal card padding (`24px`–`32px`), grid gaps (`24px`–`32px`), and vertical section rhythm (`64px`–`80px`), ensuring ample whitespace around every focal point.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  section: 80px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved primarily through warm tonal layering—**Linen** (`#FBF8F1`) cards resting on **Sandstone Cream** (`#F7F1E3`) or **Sage Mist** (`#CFE0C8`)—paired with delicate `1px` **Pebble** (`#D9D5CA`) borders and soft, diffused warm-toned ambient shadows (`0 8px 24px -6px rgba(31, 74, 55, 0.08)`). No harsh drop shadows, no neon glows, and no glassmorphism blurs over busy imagery.

## Shapes

Every surface favors approachable, organic geometry. Cards, image frames, and feature containers use `16px` (`rounded-lg`) corners; interactive buttons, category tags, and form inputs use full pill radii (`9999px`, `rounded-full`). Subtle, low-opacity organic vector shapes (water drops, leaves, gentle waves) sit behind section edges without competing with content.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, unhurried, and grounded. Hover states on cards and pill buttons transition color, border, and subtle upward lift (`translateY(-2px)`) over `180ms` with an organic ease-out curve. Nothing bounces aggressively, loops endlessly, or animates layout geometry.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is warm, plain-spoken, hopeful, and respectful. It centers Togolese communities as active partners and stewards rather than passive recipients. Headings use sentence case with calm punctuation. Calls to action use clear, inviting verb phrases ("Donate now", "See our work", "Learn more", "Join our updates"). Numbers use clean comma separators (`142,500+`), and dates use readable international format (`November 14, 2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
