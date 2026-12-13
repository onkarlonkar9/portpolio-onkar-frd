---
name: "Warm Sanctuary"
description: "An editorial, human-centered design system built on warm linen surfaces, deep forest sage, and terracotta accents for calm 1-on-1 listening spaces."
---

## Overview

Warm Sanctuary is designed for Onkar Lonkar — Friendly Listener, a non-clinical active listening and emotional support practice. The aesthetic pairs an editorial magazine rhythm with structured classic proportions: generous linen whitespace, crisp 1px tonal dividers, subtle 4px–8px corners, and expressive serif headlines balanced by clean neo-grotesque body copy. Every visual choice is meant to lower the visitor's shoulders—inviting, unhurried, and grounded in genuine human warmth without clinical coldness or visual clutter.

## Colors

The palette pairs a deep forest sage (`#134231` primary, `#2D5A47` primary container) with a warm terracotta secondary (`#97472E`) over a sunlit linen background (`#FBF9F5`). Surfaces step gently through warm parchment neutrals (`#FFFFFF`, `#F5F3EF`, `#EFEEEA`) with crisp hairline borders (`#C0C8C2`) so sections breathe without heavy drop shadows.

```yaml
colors:
  primary: "#134231"
  on-primary: "#FFFFFF"
  primary-container: "#2D5A47"
  on-primary-container: "#9FCFB7"
  secondary: "#97472E"
  on-secondary: "#FFFFFF"
  secondary-container: "#FFDBD0"
  on-secondary-container: "#772F18"
  tertiary: "#5B2E2D"
  on-tertiary: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  background: "#FBF9F5"
  on-background: "#1B1C1A"
  surface: "#FBF9F5"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F5F3EF"
  surface-container: "#EFEEEA"
  surface-container-high: "#EAE8E4"
  on-surface: "#1B1C1A"
  surface-variant: "#DCE5DE"
  on-surface-variant: "#414944"
  outline: "#717974"
  outline-variant: "#C0C8C2"
  inverse-surface: "#30312E"
  inverse-on-surface: "#F2F0ED"
```

## Typography

Editorial contrast comes from pairing **Instrument Serif** for display and section headlines with **Instrument Sans** for body copy, navigation, and UI controls, and **Spline Sans Mono** for step indices and subtle metadata. Every display or headline level above 32px includes a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Serif"
    fontSize: 64px
    fontWeight: 400
    lineHeight: 68px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Instrument Serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Instrument Serif"
    fontSize: 42px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Instrument Serif"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Instrument Serif"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

A fixed-max-width editorial grid (max 1200px) with generous page margins and 8px-base spacing rhythm. Sections alternate cleanly between full-width warm linen bands and soft container bands separated by 1px `outline-variant` rules.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and **crisp 1px hairline borders** (`outline-variant`) rather than drop shadows. Cards sit on `surface-container-lowest` (`#FFFFFF`) or `surface-container-low` (`#F5F3EF`) with subtle 1px borders; interactive hover states shift border contrast to `outline` or `primary` without heavy elevation jumps.

## Shapes

Structured Classic geometry: clean 4px–8px radii on cards, inputs, and buttons, keeping containers calm and architectural rather than overly bubbly.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are quiet, unhurried, and grounded. Button and link hovers settle within 150ms, while larger surface transitions ease smoothly over 250ms. No bouncing or looping animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, sincere, unhurried, and plain-spoken. Avoid clinical jargon or marketing buzzwords.
- **Capitalisation:** Sentence case for headlines, body copy, and descriptions; title case for primary navigation and button labels (`Book a Conversation`, `About Me`).
- **Terminology:** Always refer to sessions as "conversations" (never "appointments" or "therapy"), and clearly state the non-clinical nature of the service.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
