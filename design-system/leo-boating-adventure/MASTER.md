# Design System Master — LEO Boating & Adventure

Generated using the installed **UI/UX Pro Max** local reference data (`.agents/skills/ui-ux-pro-max/data/`) via Node.js CSV search (Python 3 runtime was not installed on this Windows host). Aligned with the existing `PRODUCT.md` and `DESIGN.md`.

## Matched Reference Records

- **Product Type (`products.csv` #31 & #37):** *Hyperlocal Services* (`Minimalism & Swiss Style` + location markers + trust colors + conversion-optimized) + *Travel/Tourism Agency* (hero-centric + mobile-first booking + destination showcase).
- **UI Reasoning (`ui-reasoning.csv` #31 & #37):** Must have `mobile-booking`; avoid complex booking flows and generic stock photos.
- **Style (`styles.csv` #50 & #12):** *Swiss Modernism 2.0* (12-column grid, mathematical 4/8px spacing, crisp asymmetric balance, minimal decoration, single primary action accent, zero glassmorphism/gradients) + *Flat Design* (clean 2D surfaces, hairline dividers, 150–200ms hover/press transitions).
- **Palette (`colors.csv` #65, #37, #104):** Trust maritime navy (`#0B1F54` aligned with `#1E3A8A`) + cool sky/sea-salt booking ground (`#F4F7FA` / `#E7EEF4` aligned with `#EFF6FF` / `#F0F9FF`) + accessible hull vermilion action accent (`#C83A10`, AA-darkened from adventure orange `#EA580C`) + sunlit brass (`#7D5500` / `#F2BE3E`) + mangrove green (`#1E5D38`) + harbour blue (`#0F5B88`).
- **Typography (`typography.csv` #14):** *News Editorial* display serif (`Newsreader`, optical size `6..72`, weights `500–700`) paired with humanist sans (`Source Sans 3`, weights `400–700`, crisp `₹` glyph and `tabular-nums`).

## Design Tokens

| Role | Token | Value | Contrast / Usage |
|---|---|---|---|
| Canvas | `--color-canvas` | `#f4f7fa` | Primary daylight-legible sea-salt page ground |
| Alt Surface | `--color-sand` | `#e7eef4` | Alternating band ground (Destinations, Video) |
| Paper | `--color-paper` | `#ffffff` | Poster mat, forms, modals, tariff ledger |
| Hairline Rule | `--color-rule` | `#cfd8e3` | Dividers and ledger separators |
| Strong Rule | `--color-rule-strong` | `#a5b4c6` | Section manifests and framed containers |
| Field Border | `--color-field-border` | `#687689` | High-contrast form control borders (≥3:1) |
| Primary Ink | `--color-navy-900` | `#0b1f54` | Headings, wordmark, single dark poster band (>14:1 on canvas) |
| Deep Ink | `--color-navy-950` | `#07163e` | Footer, lightbox frame, modal header contrast |
| Secondary Ink | `--color-ink-muted` | `#435069` | Body copy (≥7:1 on canvas/paper) |
| Subtle Ink | `--color-ink-subtle` | `#5c6678` | Metadata, captions, disclaimers (≥5:1 on canvas/paper) |
| Primary Action | `--color-vermilion-600` | `#c83a10` | Sole primary CTA (`Book on WhatsApp`), focus ring (5.3:1 white text) |
| Action Hover | `--color-vermilion-700` | `#a52e0b` | Primary hover/pressed state |
| Sunlit Brass | `--color-brass-500` / `300` / `700` | `#e8a814` / `#f2be3e` / `#7d5500` | Horizon accent, poster dark-band labels, light-band sunset text |
| Mangrove | `--color-mangrove-600` | `#1e5d38` | Mangrove Forest marker & WhatsApp confirmation |
| Harbour Blue | `--color-coastal-600` | `#0f5b88` | Fishing Harbour marker & phone-call icons |

## Applied UX & Accessibility Rules (`quick-reference.md` + `ux-guidelines.csv`)

1. **`focus-not-obscured` + fixed-bar offset:** `scroll-padding-top: 88px` globally and `scroll-padding-bottom: 88px` on mobile (`< 768px`) so anchored sections and focused controls never hide behind the fixed header or bottom booking bar.
2. **`tap-delay`:** `touch-action: manipulation` on interactive controls (`a`, `button`, `input`, `select`, `textarea`).
3. **`press-feedback` / `scale-feedback`:** Subtle compositor-only press feedback (`active:scale-[0.985]` on primary/secondary buttons, disabled under `prefers-reduced-motion`).
4. **`modal-motion` & spatial continuity:** Right-edge mobile drawer slides horizontally (`drawer-slide-in`); centered dialogs settle cleanly (`settle-up`).
5. **`contextual-live-badge-updates`:** Hero fare estimator live region announces `"Estimated total for N guests: ₹X"`.
6. **`aria-live-errors`:** Booking modal field errors carry `role="alert"` and clear immediately once input is corrected.
7. **`touch-target-size`:** Minimum `44×44px` interactive hit targets across mobile header, drawer, stepper, phone links, footer links, and modals.
8. **`aspect-ratio` / CLS:** Poster wrappers reserve `aspect-[1131/1600]` explicitly alongside `width`/`height` attributes.
9. **`redundant-entry`:** Quick guest presets (`1`, `2`, `4`, `6`) in Hero and example group fare links (`2`, `4`, `6`) in Packages pre-fill `BookingModal` directly.

## Anti-Patterns Avoided

- Generic SaaS hero templates, purple/blue glows, repeating stripe overlays, and frosted glassmorphism.
- Nested bordered cards, `rounded-3xl` pill soup, thick one-sided accent stripes (`border-t-4`).
- Placeholder/emoji icons, stock/AI destination photos, unconfirmed package prices, invented reviews.
- Exposing source file paths in visitor-facing prose.
