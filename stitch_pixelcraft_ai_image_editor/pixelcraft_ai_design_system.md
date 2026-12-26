---
name: "PixelCraft AI Design System"
description: "Modern dark-first AI image editing SaaS design system with deep navy surfaces, electric purple-blue primaries, cyan-violet accents, and Inter typography."
---

## Overview

PixelCraft AI is a precision-engineered, AI-powered image editing SaaS platform inspired by the speed of Remove.bg, the clarity of Canva, and the utility of Photopea. The interface pairs a deep navy dark-mode canvas with crisp, high-contrast surfaces, electric purple-blue primary actions, and subtle cyan-violet accent gradients.

- **Brand Personality:** Fast, capable, studio-grade, and approachable.
- **Target Audience:** Content creators, e-commerce sellers, marketers, and developers preparing web and social assets.
- **Design Style:** Modern minimal SaaS — rounded cards, subtle ambient shadows, clean tonal surface layering, and smooth micro-interactions.

## Colors

The palette anchors on a deep navy background (`#0F1322`) with elevated slate-navy containers (`#171B2A` to `#252939`) so uploaded photos and before/after previews pop without pure-black halation. Electric purple-blue (`#5B4BFF`) drives primary actions, while cyan (`#4CD7F6`) and violet (`#8B5CF6`) provide gradient accents and active tool highlights. Clean light surfaces (`#FFFFFF` / `#FAF8FF`) support light-mode previews and the Settings theme switcher.

```yaml
colors:
  brand-purple: "#5B4BFF"
  brand-blue: "#3B82F6"
  brand-cyan: "#06B6D4"
  brand-violet: "#8B5CF6"
  success: "#10B981"
  on-success: "#052E16"
  success-container: "#064E3B"
  on-success-container: "#A7F3D0"
  warning: "#F59E0B"
  on-warning: "#451A03"
  warning-container: "#78350F"
  on-warning-container: "#FDE68A"
  light:
    primary: "#4129E7"
    on-primary: "#FFFFFF"
    primary-container: "#5B4BFF"
    on-primary-container: "#EDE9FF"
    secondary: "#00687A"
    on-secondary: "#FFFFFF"
    secondary-container: "#57DFFE"
    on-secondary-container: "#006172"
    tertiary: "#612ACA"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#7A49E4"
    on-tertiary-container: "#F2E8FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#171B2A"
    surface: "#FAF8FF"
    surface-dim: "#D6D9EF"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F2FF"
    surface-container: "#EBEDFF"
    surface-container-high: "#E4E7FD"
    surface-container-highest: "#DFE1F7"
    on-surface: "#171B2A"
    surface-variant: "#E4E0F6"
    on-surface-variant: "#464556"
    outline: "#777588"
    outline-variant: "#C7C4D9"
    inverse-surface: "#2C3040"
    inverse-on-surface: "#EFF0FF"
    inverse-primary: "#C4C0FF"
  dark:
    primary: "#C4C0FF"
    on-primary: "#2200A3"
    primary-container: "#5B4BFF"
    on-primary-container: "#EDE9FF"
    secondary: "#4CD7F6"
    on-secondary: "#003640"
    secondary-container: "#03B5D3"
    on-secondary-container: "#00424E"
    tertiary: "#D0BCFF"
    on-tertiary: "#3C0091"
    tertiary-container: "#7A49E4"
    on-tertiary-container: "#F2E8FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0F1322"
    on-background: "#DFE1F7"
    surface: "#0F1322"
    surface-dim: "#090D1C"
    surface-bright: "#353849"
    surface-container-lowest: "#090D1C"
    surface-container-low: "#171B2A"
    surface-container: "#1B1F2F"
    surface-container-high: "#252939"
    surface-container-highest: "#303445"
    on-surface: "#DFE1F7"
    surface-variant: "#464556"
    on-surface-variant: "#C7C4D9"
    outline: "#918EA2"
    outline-variant: "#464556"
    inverse-surface: "#DFE1F7"
    inverse-on-surface: "#2C3040"
    inverse-primary: "#4E3BF3"
```

## Typography

**Inter** handles all display, headline, body, and UI control labels with crisp geometric clarity at every density. **JetBrains Mono** renders pixel dimensions, file sizes, compression ratios, and credit counters with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 64px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Inter"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Marketing pages use a centered 12-column grid (`max-w-7xl`, `1280px`) with generous vertical rhythm. Application screens use a fixed 256px left sidebar on desktop (collapsing to a drawer on mobile/tablet) paired with a fluid main workspace. Editor workspaces split into a central interactive canvas stage and a 320px right-hand inspector panel. All spacing follows a 4px base grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`) paired with subtle `1px` `outline-variant` hairlines. Primary CTAs and floating toolbars use diffused ambient shadows tinted with deep navy rather than heavy black drop shadows.

## Shapes

Cards, editor canvases, and panels use generous rounded corners (`12px` to `16px`) for a modern SaaS feel, while inputs, buttons, and badges use `8px` to `10px` or `full` pill radii.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and immediate: button hovers, slider adjustments, and tab switches resolve within `150ms`. Panels and modals enter with a decelerating `220ms` ease.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, encouraging, and studio-savvy — clear outcomes without marketing fluff.
- **Capitalisation:** Sentence case for body and descriptions; Title Case for navigation items, tool names, and primary CTAs.
- **Action labels:** Verb-first outcomes (`Remove Background`, `Download PNG`, `Convert to WEBP`, `Apply Changes`).
- **Numbers & units:** Always use `tabular-nums` for dimensions (`1080 × 1080 px`), file sizes (`2.4 MB → 312 KB`), percentages (`-87%`), and credits (`142 / 500 credits`).
- **Empty, loading, and error states:** Every editor includes a drag-and-drop empty state, an animated processing indicator state, and a clear recovery action on error.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
