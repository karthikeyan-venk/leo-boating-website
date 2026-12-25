# LEO Boating & Adventure — Website

A fast, zero-cost, static landing website built for **LEO Boating & Adventure** (next to Pondy Marina Beach, Vambakeerapalayam, Puducherry). Visitors can explore poster-sourced routes, view the original promotional poster in full resolution, inspect business contact details, and prepare pre-filled booking enquiries in WhatsApp.

> **Important:** Messages are **never** sent automatically. Clicking **Open WhatsApp** opens a pre-filled `https://wa.me/` chat so customers can review their message and tap **Send** manually.

---

## Technology Stack

- **React 19** + **TypeScript** (strict mode)
- **Vite** (static build outputting to `dist/`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **Node built-in test runner** (`node --test`) — zero extra test packages
- **Hosting:** Static frontend ready for **Cloudflare Pages** (zero backend, zero database, zero paid APIs, zero subscriptions)

Google Fonts (`Cormorant Garamond` and `Plus Jakarta Sans`) are loaded with full system font fallbacks so the site remains readable even if external fonts cannot load.

---

## Getting Started (Local Development)

### Prerequisites
- [Node.js](https://nodejs.org/) v24+ (v24 runs TypeScript unit tests directly with `node --test`)
- npm (bundled with Node.js)

> **Windows PowerShell tip:** If PowerShell blocks `npm.ps1` due to execution policy, use `npm.cmd` and `npx.cmd` instead of `npm` and `npx`.

### Installation & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (hot reload)
npm run dev

# 3. Run TypeScript checks
npm run typecheck

# 4. Run automated unit tests (WhatsApp & formatting utilities)
npm test

# 5. Build production files into dist/
npm run build

# 6. Preview the production dist/ folder locally
npm run preview
```

---

## Project Folder Structure

```text
BOATHOUSE-WEBSITE/
├── public/
│   ├── _headers                    # Cloudflare Pages security & caching headers
│   ├── favicon.svg                 # Typographic LEO monogram icon
│   ├── robots.txt                  # Search engine indexing rules
│   └── images/
│       └── leo-boating-poster.jpeg # Original unmodified promotional poster (1131 × 1600 px)
├── src/
│   ├── config/
│   │   └── site.ts                 # Central WhatsApp number, poster metadata, YouTube ID, SEO
│   ├── data/
│   │   ├── business.ts             # Business details, phones, location, timing, socials
│   │   ├── destinations.ts         # Four poster-listed destinations
│   │   ├── packages.ts             # Editable package slots (hidden while unconfirmed)
│   │   └── gallery.ts              # Editable gallery items & category filters
│   ├── types/
│   │   └── index.ts                # Shared TypeScript interfaces
│   ├── utils/
│   │   ├── dialog.ts               # Native <dialog> fallback & local date helpers
│   │   ├── format.ts               # INR currency, duration, members, date formatting
│   │   └── whatsapp.ts             # Phone validation, message builder, wa.me URL builder
│   ├── components/                 # Reusable sections, header, footer & native dialogs
│   ├── App.tsx                     # Page layout & modal state
│   ├── main.tsx                    # React entry point
│   └── index.css                   # Brand palette tokens, typography & modal styles
├── tests/
│   └── whatsapp.test.ts            # Unit tests for formatting, validation & wa.me URLs
├── index.html                      # SEO title, Open Graph, Twitter Card & JSON-LD schema
├── vite.config.ts                  # Vite config (output directory: dist)
└── tsconfig*.json                  # Strict TypeScript configs
```

---

## How to Customize Content

### 1. Update the WhatsApp Booking Number
The booking WhatsApp number is stored in **one place only**: `src/config/site.ts`.

```ts
whatsappNumber: '918807778733', // Country code + digits only, no "+" or spaces
whatsappConfigured: true,
```

- Do **not** duplicate the WhatsApp number across components.
- All WhatsApp enquiry buttons and the booking modal read from this single config through `src/utils/whatsapp.ts`.

### 2. Update Business Details, Phones, Location & Social Links
Edit `src/data/business.ts`:
- **Phones:** Update `phones` (`display`, `digits`, `telHref`, `whatsappConfirmed`).
- **Location & Google Maps:** Replace `location.googleMapsUrl` with your verified Google Maps pin URL to show an **Open in Google Maps** button automatically.
- **Operating timing & registration:** Keep poster-sourced values accurate (`3798/Tourism/U5/2023`, `6:00 AM–5:00 PM, every day`).
- **Social media:** Add URLs to `socials` (`instagram`, `facebook`, `youtube`). Empty URLs are hidden from active links so there are no broken links.
- **Facilities:** Add verified onboard facilities to `facilities: []` once confirmed.

### 3. Replace the Promotional Poster
1. Save the new original poster image inside `public/images/` (for example, `public/images/leo-boating-poster.jpeg`).
2. Keep its original aspect ratio — the site uses `object-contain` so nothing is cropped or altered.
3. If the filename or pixel dimensions change, update `promoPoster.src`, `promoPoster.alt`, `seo.ogImage` in `src/config/site.ts`, plus the `og:image` / `twitter:image` meta tags in `index.html` and `width`/`height` attributes in `PromoPosterSection.tsx`, `GallerySection.tsx`, and `LightboxModal.tsx`.

### 4. Add Destination Photographs
1. Copy real, high-resolution photos (WebP or JPEG, ideally compressed under ~300 KB each) into `public/images/`.
   - Example filenames: `mangrove-forest.webp`, `fishing-harbour.webp`, `arikamedu.webp`, `ocean-mouth.webp`.
2. Add the verified `description`, `tripDurationLabel`, and `image` path (e.g. `'/images/mangrove-forest.webp'`) in `src/data/destinations.ts`.
3. Add any extra photos you want shown in the lightbox gallery to `src/data/gallery.ts` (and add matching filter pills in `GALLERY_CATEGORIES` if desired).

### 5. Add the Promotional YouTube Video
1. Copy the **11-character video ID** from your YouTube link (for example, from `https://www.youtube.com/watch?v=ABC123xyz89`, the ID is `ABC123xyz89`).
2. Paste it into `src/config/site.ts`:
   ```ts
   promoVideo: {
     youtubeId: 'ABC123xyz89',
     title: 'LEO Boating & Adventure — Official Video',
     // ...
   }
   ```
3. The placeholder automatically switches to a privacy-enhanced `youtube-nocookie.com` player that loads only after visitors click Play.

### 6. Update Package Prices, Durations & Member Limits
Open `src/data/packages.ts`. Four editable slots are ready for future use, and **unconfirmed slots stay hidden from public visitors automatically** while `isPlaceholder: true` or `priceInr: null`.

To publish a real package:
1. Fill in confirmed `priceInr` (number in INR, e.g., `1500`), `priceUnit` (e.g., `'per person'` or `'per trip'`), `minMembers`, `maxMembers`, `duration`, `facilities`, and `additionalInfo`.
2. Set `isPlaceholder: false`.
3. Run `npm run build` — the package card and its validated booking option will appear automatically in both the Packages section and the WhatsApp Booking modal.

---

## Deploying to Cloudflare Pages (Free Tier)

1. Push this repository to **GitHub** (create a new empty repository, then run `git remote add origin <repo-url>` and `git push -u origin main`).
2. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select your GitHub repository and use these settings:
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**.
5. Once your final public URL is confirmed, optionally uncomment `<link rel="canonical">` in `index.html` and the `Sitemap:` line in `public/robots.txt`.

Security and caching headers are already configured in `public/_headers`.

---

## Data Accuracy Note

Business contact numbers, daily timing (`6:00 AM–5:00 PM, every day`), destination names (`Mangrove Forest`, `Fishing Harbour`, `Arikamedu`, `Ocean Mouth`), location (`Next to Pondy Marina Beach, Vambakeerapalayam, Puducherry`), registration (`3798/Tourism/U5/2023`), and tourism approval wording are sourced directly from the supplied promotional poster. No independent verification, ratings, reviews, coordinates, or unconfirmed package prices are claimed.
