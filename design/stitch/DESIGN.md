---
name: "Chalk & Coral"
description: "Airy daylight minimalism for Split with friends, pairing crisp chalk surfaces and high-contrast ink actions with coral status cues and pastel friend halos."
---

## Overview

**Chalk & Coral** is the design system for **Split with friends**, a mobile-first web app for splitting group trip expenses among friends in India. It pairs clean, daylight-first minimalism with friendly, approachable touches: crisp white cards over a soft chalk canvas, pitch-black pill primary actions, deep coral for money owed, forest green for money owed back, and soft pastel halos around friend avatars.

## Colors

The palette is light-mode first. High-contrast ink anchors primary actions and rupee totals, while semantic colors are reserved strictly for financial direction (owed vs. owes) and friend identity halos.

- **Primary (`#000000` / `on-primary: #FFFFFF`):** Pitch-black ink used for primary pill CTAs (`Add expense`, `Create trip`, `Record payment`), active tab indicators, and primary brand marks.
- **Secondary (`#B5182C` / `on-secondary: #FFFFFF`):** Deep coral-crimson used for "owes" balances, settle-up action links, and destructive or negative balance cues.
- **Secondary Container (`#FFEDEB` / `on-secondary-container: #680011`):** Soft coral tint used for "Owes" status pills and negative balance badges.
- **Success (`#15803D` / `on-success: #FFFFFF`) & Success Container (`#ECFDF5` / `on-success-container: #14532D`):** Forest green and mint tint used exclusively for "Gets back" / owed-to-you balances and settled states.
- **Surface (`#FDF8F8`), Surface Container Lowest (`#FFFFFF`), & Surface Container Low (`#F7F3F2`):** The chalk canvas (`surface`), elevated white cards and list rows (`surface-container-lowest`), and subtle input or chip fills (`surface-container-low`).
- **Outline (`#747878`) & Outline Variant (`#C4C7C7`):** Hairline 1px card and input borders (`outline-variant`) and secondary icon/helper states (`outline`).
- **Pastel Friend Halos (`halo-lavender`, `halo-sky`, `halo-peach`, `halo-mint`, `halo-blush`):** Decorative circular avatar backgrounds and expense category icon containers that give each friend and category an instant visual signature.

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#ECFDF5"
  on-success-container: "#14532D"
  halo-lavender: "#E2D6FF"
  halo-sky: "#C4E7FF"
  halo-peach: "#FFE3B3"
  halo-mint: "#C7F5D4"
  halo-blush: "#FFD0DD"
  light:
    primary: "#000000"
    on-primary: "#FFFFFF"
    primary-container: "#1C1B1B"
    on-primary-container: "#858383"
    secondary: "#B5182C"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFEDEB"
    on-secondary-container: "#680011"
    tertiary: "#000000"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#1D1B1A"
    on-tertiary-container: "#868381"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FDF8F8"
    on-background: "#1C1B1B"
    surface: "#FDF8F8"
    surface-dim: "#DDD9D8"
    surface-bright: "#FDF8F8"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F3F2"
    surface-container: "#F1EDEC"
    surface-container-high: "#EBE7E6"
    surface-container-highest: "#E5E2E1"
    on-surface: "#1C1B1B"
    surface-variant: "#E0E3E3"
    on-surface-variant: "#444748"
    outline: "#747878"
    outline-variant: "#C4C7C7"
    inverse-surface: "#313030"
    inverse-on-surface: "#F4F0EF"
    inverse-primary: "#C8C6C5"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#C8C6C5"
    on-primary: "#313030"
    primary-container: "#111111"
    on-primary-container: "#7E7C7C"
    secondary: "#FFB3B1"
    on-secondary: "#680011"
    secondary-container: "#A0001F"
    on-secondary-container: "#FFA8A6"
    tertiary: "#CAC6C3"
    on-tertiary: "#32302F"
    tertiary-container: "#121110"
    on-tertiary-container: "#7F7C7A"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#141313"
    on-background: "#E5E2E1"
    surface: "#141313"
    surface-dim: "#141313"
    surface-bright: "#3A3939"
    surface-container-lowest: "#0E0E0E"
    surface-container-low: "#1C1B1B"
    surface-container: "#201F1F"
    surface-container-high: "#2B2A2A"
    surface-container-highest: "#353434"
    on-surface: "#E5E2E1"
    surface-variant: "#444748"
    on-surface-variant: "#C4C7C7"
    outline: "#8E9192"
    outline-variant: "#444748"
    inverse-surface: "#E5E2E1"
    inverse-on-surface: "#313030"
    inverse-primary: "#5F5E5E"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Plus Jakarta Sans** drives headlines, rupee totals, and button labels with geometric clarity; **Instrument Sans** handles body copy, friend names, and expense descriptions; **Source Code Pro** is available for monospace reference codes or itemized breakdowns. All currency amounts (`₹`), dates, and counts use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 44px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first single-column **Fluid Grid** (`max-w-[390px]` centered on desktop) built on a strict **4px / 8px** spacing scale. Page horizontal padding is `20px` (`gutter-page`), section gaps are `24px` (`gutter-lg`), and card/list internal padding is `16px` (`gutter-md`). Interactive tap targets—buttons, list rows, and friend chips—are at least `48px` tall (`56px` for primary sticky CTAs).

```yaml
spacing:
  gutter-2xs: 4px
  gutter-xs: 8px
  gutter-sm: 12px
  gutter-md: 16px
  gutter-page: 20px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
```

## Elevation & Depth

Flat, hairline-bordered **Low-contrast outlines** replace heavy drop shadows. White cards (`bg-light-surface-container-lowest`) sit cleanly on the chalk canvas (`bg-light-surface`) with a 1px `border-light-outline-variant` border. Only the sticky bottom primary CTA bar uses a soft top-fade gradient and subtle elevation shadow so it floats cleanly above scrolling lists.

## Shapes

Generous, friendly rounding across every surface: full pills (`9999px`) for primary buttons, friend chips, and status badges; `24px` (`xl`) for hero summary cards and modal sheets; `16px` (`lg`) for expense list rows, balance cards, and text inputs; and `12px` (`md`) for nested icon badges.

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

Motion is crisp and immediate: button presses scale down subtly (`scale-95` or `scale-[0.98]`) within `100ms`, and bottom sheets or inline feedback transition over `200ms` with an ease-out curve. Nothing loops or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, clear, and direct—like a reliable friend keeping the trip tab tidy.
- **Capitalisation:** Sentence case everywhere (`Add expense`, `Beachfront villa`, `Gets back`, `Who pays whom`).
- **Button & action labels:** Verb-first and outcome-specific (`Create trip`, `Add expense`, `Save expense`, `Mark as paid`).
- **Numbers & currency:** Always format Indian rupees with the `₹` symbol and Indian comma grouping (`₹42,850`, `₹4,620`), using `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
