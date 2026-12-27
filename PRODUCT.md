# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

*(Inferred from repository copy, promotional poster, and booking workflow — no interactive user interview was run in this unattended transformation session.)*

- **Primary:** Leisure travellers, families, couples, and friend groups visiting Pondy Marina Beach / Puducherry who discover LEO Boating & Adventure via search, the printed promotional poster QR code, or local referral. Most browse on mobile phones in bright daylight, often comparing options quickly before calling or messaging.
- **Secondary:** Visitors planning a sunset boat trip who need advance pre-booking confirmation, operating hours, boarding location, and an upfront per-person ride estimate.

## Product Purpose

Provide a fast, honest, static landing website for **LEO Boating & Adventure** (next to Pondy Marina Beach, Vambakeerapalayam, Puducherry) that shows verified poster-sourced details, lets visitors inspect the original unmodified promotional poster and QR code, displays the confirmed per-person ride cost with an instant group estimator, and opens a pre-filled WhatsApp booking enquiry (`https://wa.me/`) or direct phone call. Success means visitors confirm legitimacy, understand route stops and fare immediately, and start a WhatsApp or phone enquiry without friction.

## Positioning

A real local boating operator next to Pondy Marina Beach presenting transparent, poster-sourced facts (real boat photography on the official promotional poster, printed registration number `3798/Tourism/U5/2023`, daily timing `6:00 AM–5:00 PM`, and confirmed `₹400 per person` fare) with zero invented reviews, zero fabricated amenities, zero unconfirmed package claims, and zero automated message sending.

## Operating Context

- **Static frontend hosting:** Vite + React 19 + TypeScript + Tailwind CSS v4, deployed as static assets (Cloudflare Pages ready) with zero backend, database, or paid APIs.
- **Primary booking channel:** Pre-filled `https://wa.me/918807778733?text=...` chat launched manually so visitors review and tap **Send** themselves.
- **Secondary channel:** Direct `tel:` calls to the two poster-listed numbers (`88077 78733` and `99940 08832`).
- **Bright coastal mobile context:** High contrast and comfortable tap targets (44px+) matter for outdoor phone viewing.

## Capabilities and Constraints

- **Confirmed booking number (single source of truth):** `src/config/site.ts` (`918807778733`). Do not duplicate across components.
- **Confirmed ride cost:** `₹400 per person` (`BUSINESS_INFO.pricing.rideCostPerPersonInr: 400`, `unit: 'per person'`).
- **Poster-listed route stops (no invented descriptions/durations/photos):** `Mangrove Forest`, `Fishing Harbour`, `Arikamedu`, `Ocean Mouth`.
- **Operating timing (from poster):** `6:00 AM–5:00 PM, every day`, plus `Pre Booking For SUN SET`.
- **Location (from poster):** `Next to Pondy Marina Beach, Vambakeerapalayam, Puducherry`.
- **Registration & approval wording (from poster):** `3798/Tourism/U5/2023` and `Approved by Department of Tourism, Pondicherry.` (always note independent verification is not claimed).
- **Unconfirmed placeholders (must stay hidden or clearly pending):** Individual package prices/durations/capacities in `src/data/packages.ts`, onboard facilities list, standalone destination photos, Google Maps pin URL, email, social URLs, and YouTube promotional video ID.
- **Preserve:** All section anchor links (`#about`, `#destinations`, `#poster`, `#packages`, `#gallery`, `#video`, `#contact`), native `<dialog>` booking & lightbox modals, message preview & copy button, validation logic, unit tests (`npm test`), and strict TypeScript build (`npm run build`).
- **Do not add unnecessary npm dependencies.**

## Brand Commitments

- **Business name:** LEO Boating & Adventure.
- **Website label:** `www.leoboating.in`.
- **Wordmark policy:** Pure typographic wordmark aligned with the poster's wording and navy/vermilion/brass palette; do not invent a replacement logo or emblem.
- **Poster asset policy:** Display `public/images/leo-boating-poster.jpeg` (`1131 × 1600 px`) unmodified with original portrait aspect ratio (`object-contain`), never cropped, recreated, or AI-generated, and clickable to enlarge in the lightbox.
- **No developer jargon in visitor-facing UI:** File paths and code setup instructions stay in `README.md` and code comments, not in customer-facing paragraphs.

## Evidence on Hand

- `public/images/leo-boating-poster.jpeg` (`1131 × 1600 px`, unmodified original promotional poster showing boat *LITTO*, passengers in life jackets, Mangrove Forest, Fishing Harbour, Arikamedu, Ocean Mouth, sunset rider inset, and online booking QR code).
- Confirmed WhatsApp number (`88077 78733`), secondary poster phone (`99940 08832`), and confirmed ride fare (`₹400 per person`).
- **Explicit absences (must NOT be fabricated):** Standalone destination photos, promotional YouTube video, customer reviews/ratings, package-specific pricing/durations, overnight availability, safety-equipment inventories, Google Maps coordinates, and social URLs.

## Product Principles

1. **Fact-first honesty:** Every published number, stop, credential, and image reflects verified poster evidence or explicit business confirmation.
2. **Real artifact forward:** Show the genuine promotional poster early and clearly so visitors trust the business immediately.
3. **Instant booking math:** Make the `₹400 per person` fare and group estimate effortlessly interactive before opening WhatsApp.
4. **Manual user control:** Always show the prepared WhatsApp message clearly and never auto-send anything.
5. **Sunlight-legible mobile craft:** Prioritize outdoor readability, generous spacing, and thumb-friendly call/WhatsApp actions on phones.

## Accessibility & Inclusion

- Target WCAG AA minimum contrast (`>= 4.5:1` for normal text, `>= 3:1` for large text and UI boundaries).
- Honor `prefers-reduced-motion` and `@media (forced-colors: active)`.
- Maintain native `<dialog>` keyboard navigation (`Esc`, focus management, light dismiss), clear form labels and inline errors, semantic landmarks, `skip to main content`, `>= 44px` touch targets, and fluid `clamp()` typography that scales cleanly to 200% zoom and 320px width.
