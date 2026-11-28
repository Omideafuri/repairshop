# TamirAtölye — Bilingual (TR/EN) Repair Shop Website

Production-ready Astro + Tailwind CSS + React Islands website for an independent phone, laptop, and home appliance ("beyaz eşya") repair shop in Turkey.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing Business Data

All business details live in **one file**: `src/site.config.ts`.
Update `SHOP_NAME`, `PHONE`, `WHATSAPP_NUMBER` (format: `905XXXXXXXXX` without `+`), `EMAIL`, `ADDRESS`, `DISTRICT`, `CITY`, `HOURS`, `GOOGLE_MAPS_URL`, `INSTAGRAM`, `WARRANTY_DAYS`, `REVIEW_COUNT`, `RATING`, and `SITE_URL`.

## Editing Content & Prices

- **Programmatic Repair Pages (12 sample entries)**: `src/data/repairs.json`
- **Price Estimator Options**: `src/components/islands/PriceEstimator.tsx`
- **Customer Reviews**: `src/data/reviews.json`
- **FAQs**: `src/data/faqs.json`
- **Mock Repair Tracker**: `src/data/tracker-mock.json`
- **Blog Posts**: `src/content/blog/tr/*.md` and `src/content/blog/en/*.md`

## Adding or Editing Language Strings

1. Add the key to both `src/i18n/tr.json` and `src/i18n/en.json`.
2. Use `t.<section>.<key>` inside Astro components or pass `t` to React islands.
3. For dynamic placeholders (like `{DISTRICT}` or `{WARRANTY_DAYS}`), wrap the string with `tFormat(...)` from `src/i18n/utils.ts`.

## Deploying to Vercel

1. Import `https://github.com/Omideafuri/repairshop` in [Vercel](https://vercel.com/new).
2. `vercel.json` is preconfigured with:
   - **Framework Preset**: `Astro`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add Environment Variables in **Project Settings → Environment Variables** for `/api/contact` ([api/contact.ts](api/contact.ts)):
   - `RESEND_API_KEY`
   - `SHOP_EMAIL`
   - `FROM_EMAIL` (verified sender domain in Resend)
   - `TURNSTILE_SECRET_KEY` (matching `TURNSTILE_SITE_KEY` in `src/site.config.ts`)
4. Update `SITE_URL` in `src/site.config.ts` and `public/robots.txt` to your production Vercel domain.

## Deploying to Cloudflare Pages

1. Push the repository to GitHub/GitLab.
2. Create a Cloudflare Pages project with:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. Add environment variables in Cloudflare Pages for the contact form function (`functions/api/contact.ts`):
   - `RESEND_API_KEY`
   - `SHOP_EMAIL`
   - `FROM_EMAIL` (verified sender domain in Resend)
   - `TURNSTILE_SECRET_KEY` (matching `TURNSTILE_SITE_KEY` in `src/site.config.ts`)

## Assets & Data You Still Need to Provide

- [ ] Real shop details in `src/site.config.ts` (phone, WhatsApp, address, coordinates, Google Maps link, domain URL)
- [ ] Custom logo SVG (`public/favicon.svg` and header badge in `src/components/Header.astro`)
- [ ] Real workshop, before/after, and customer portrait photos (replace files in `src/assets/images/`)
- [ ] Optional short muted looping hero/about videos (MP4/WebM under 1MB) if desired
- [ ] Verified price list (`src/data/repairs.json` and `src/components/islands/PriceEstimator.tsx`)
- [ ] Real Google reviews (`src/data/reviews.json`) and live repair tracking API/database (replacing `src/data/tracker-mock.json`)
- [ ] Resend API key & Cloudflare Turnstile keys for `/api/contact`
