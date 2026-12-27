---
name: LEO Boating & Adventure
description: Sunlit Bay of Bengal ocean broadside combining layered seafoam, lagoon mist, deep ocean teal gradients, organic SVG swells, the unmodified promotional poster, and hull vermilion actions.
colors:
  canvas: "#ecf6f8"
  sand: "#d8edf2"
  paper: "#ffffff"
  rule: "#b4d5dd"
  rule-strong: "#6fa4b2"
  field-border: "#3d6f7c"
  navy-950: "#032230"
  navy-900: "#06384b"
  navy-800: "#0a516a"
  ocean-700: "#095d75"
  ocean-600: "#0b7a96"
  ocean-400: "#38a8bf"
  ocean-300: "#7ad0df"
  ocean-200: "#a8e2ec"
  ocean-50: "#e5f5f8"
  ocean-stop-mid: "#05364a"
  ocean-stop-teal: "#085972"
  ocean-stop-cerulean: "#0c7894"
  ocean-cinema-mid: "#07475e"
  ocean-cinema-end: "#0a6882"
  ink-muted: "#1e4959"
  ink-subtle: "#356070"
  vermilion-700: "#a52e0b"
  vermilion-600: "#c83a10"
  vermilion-50: "#fbf0eb"
  brass-700: "#7d5400"
  brass-500: "#ebb020"
  brass-300: "#f6cb5c"
  brass-50: "#fdf6e3"
  mangrove-700: "#135032"
  mangrove-600: "#17643f"
  mangrove-50: "#eaf5ef"
  coastal-700: "#095a78"
  coastal-600: "#0b6f91"
  coastal-50: "#e6f4f8"
typography:
  display:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.5rem, 1.55rem + 3.2vw, 4.35rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.95rem, 1.4rem + 1.7vw, 2.85rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.35rem, 1.15rem + 0.55vw, 1.8rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Source Sans 3, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Source Sans 3, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.1em"
rounded:
  none: "0px"
  sm: "4px"
  md: "6px"
  lg: "10px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section-sm: "64px"
  section-lg: "96px"
components:
  button-primary:
    backgroundColor: "{colors.vermilion-600}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-700}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy-900}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy-950}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  dialog-surface:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy-950}"
    rounded: "{rounded.lg}"
    padding: "0px"
---

# Design System: LEO Boating & Adventure

## Overview

**Creative North Star: "The Bay of Bengal Horizon"**

Built specifically for an ocean boating service next to Pondy Marina Beach in Puducherry, the site moves through authentic Bay of Bengal water tones — sunlit seafoam (`#ECF6F8`), tidal lagoon mist (`#D8EDF2`), crisp surf white (`#FFFFFF`), deep ocean teal (`#06384B`–`#0C7894`), and midnight abyss (`#032230`) — connected by organic layered SVG ocean swell dividers (`WaveDivider.tsx`). The real unmodified *LITTO* boat poster (`1131×1600`) stands inside the sunlit deep-ocean hero beside a crisp surf-white Charter Estimator (`₹400 per person` with one-tap `1 / 2 / 4 / 6` presets).

**Key Characteristics:**
- Natural vertical ocean depth gradients (no neon/purple blobs, no glassmorphism) paired with gently drifting layered SVG surf swells honoring `prefers-reduced-motion`.
- Seamless organic wave dividers connecting alternating light seafoam/surf bands with deep-ocean feature bands (`#poster`, `#video`, `Footer`).
- Poster-authentic accents: boat-hull vermilion (`#C83A10`) reserved for primary WhatsApp booking actions and sunrise/sunset brass (`#EBB020` / `#F6CB5C` / `#7D5400`).
- Literary upright `Newsreader` display headings paired with daylight-legible `Source Sans 3` body and `tabular-nums`.

## Colors

### Ocean Depths & Grounds
- **Sea-Foam Canvas** (`#ECF6F8`) & **Tidal Mist** (`#D8EDF2`): Primary light coastal surfaces.
- **Surf White** (`#FFFFFF`): Poster mat, charter estimator, modals, forms, and calm reading bands.
- **Ocean Midnight** (`#032230`), **Bay Deep** (`#06384B`), and **Cerulean Stops** (`#05364A`, `#085972`, `#0C7894`, `#07475E`, `#0A6882`): Layered Bay of Bengal depth across the hero horizon, poster reference band, video cinema frame, and footer.
- **Horizon Rules** (`#B4D5DD`, `#6FA4B2`) & **Field Border** (`#3D6F7C`): Sea-glass dividers and accessible ≥3:1 input borders.
- **Ocean Inks** (`#1E4959`, `#356070`): High-contrast secondary and caption text.

### Accents (Poster-Sourced)
- **Hull Vermilion** (`#C83A10`, hover `#A52E0B`): Sole primary booking CTA (`Book on WhatsApp`), header rim, and focus indicator.
- **Sunrise Brass** (`#EBB020` / `#F6CB5C` on dark; `#7D5400` on light): Sunset pre-booking highlights and estimator horizon rule.
- **Mangrove Green** (`#17643F`) & **Harbour Cerulean** (`#0B6F91`): Route stop identifiers matching the poster photos.

## Typography

**Display Font:** `Newsreader` (upright weights `500–700`, Georgia fallback).
**Body & UI Font:** `Source Sans 3` (`400–700`, system sans fallback, crisp `₹` glyph and `tabular-nums`).

## Layout

Alternating sunlit/oceanic rhythm connected via `WaveDivider`: Deep Ocean Hero + animated swell + midnight route strip → Surf White (`About`) → Tidal Mist (`Destinations` 4-stop harbour plates) → Deep Ocean (`Official Poster Reference` + crisp white QR ticket panel) → Seafoam (`Boarding Tariff` with sunlit brass fare column) → Surf White (`Gallery`) → Tidal Mist (`Promotional Video` ocean cinema frame) → Surf White (`Contact`) → Ocean Midnight (`Footer`).

## Elevation & Depth

Physical offset shadows strictly on the framed promotional poster (`poster-mat`) and native `<dialog>` overlays. Surface depth relies on ocean color layering and crisp sea-glass hairlines.

## Shapes

Sharp broadside corners (`0px` full bands, `4px` stop plates and poster mat, `6px` buttons and inputs, `10px` modal dialogs) balanced by organic curved SVG swell transitions between sections.

## Components

- **WaveDivider:** Multi-layer decorative SVG ocean swell (`aria-hidden="true"`, `preserveAspectRatio="none"`).
- **Hero Charter Estimator:** Crisp `border-y-2 border-brass-500` white ledger with `−/+` stepper, live `₹400 × guests` total (`aria-live="polite"`), one-tap `1 / 2 / 4 / 6` presets, `Book on WhatsApp`, and direct `Call` action.
- **Harbour Stop Plates:** Four solid high-contrast poster-coloured stop tiles (Mangrove, Harbour, Arikamedu, Ocean Mouth).
- **Boarding Tariff Sheet:** Navy-headed tariff card combining the 4 poster stops with a warm sunlit `brass-50` fare column and clickable `2 / 4 / 6 guests` quick-fill triggers.
- **Modals & Mobile Drawer:** Native `<dialog>` overlays with horizontal slide-in motion for the mobile drawer, `role="alert"` inline errors, `closedby="any"` + fallback, and `min-h-[44px]` touch targets.

## Do's and Don'ts

### Do:
- **Do** keep `public/images/leo-boating-poster.jpeg` unmodified (`1131×1600`, `object-contain`) and clickable to enlarge.
- **Do** keep animated hero wave drift strictly inside `@media (prefers-reduced-motion: no-preference)`.
- **Do** use `scroll-padding-top` / `scroll-padding-bottom`, `touch-action: manipulation`, and `tabular-nums` for fares, timings, and phone numbers.

### Don't:
- **Don't** introduce purple/pink neon gradients, glassmorphism blur blobs, thick one-sided borders on rounded cards, or eyebrow pills.
- **Don't** fabricate unconfirmed package prices, durations, amenities, reviews, or destination photos.
