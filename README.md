# Khinda Limited Website

Multi-page architectural website for **Khinda Limited** — a licensed, insured, and WCB-covered family-owned company specializing in **Precision Millwork**, **Professional Painting**, and **Quality Flooring**, with supporting renovations, basement development, and exterior finishing across **Alberta and British Columbia**.

## Tech Stack
- **React 18** + **TypeScript** + **Vite 5**
- **React Router DOM v7** (client-side multi-page routing)
- **CSS Modules** with honed limestone, ink, and brushed-gold design tokens
- **Google Fonts:** `Plus Jakarta Sans`, `Playfair Display`, `Inter`

## Pages & Routes
| Route | Description |
| --- | --- |
| `/` | Editorial landing experience with auto-crossfading hero, Three Worlds showcases, Selected Work preview, on-site crew showcase & testimonials |
| `/services` | All 6 capabilities in alternating chapters with category-specific auto-slideshows & 4-step process band |
| `/services/:slug` | Dedicated detail pages (`millwork`, `painting`, `flooring`, `planning`, `renovations`, `exteriors`) |
| `/products` | Material & finish spreads covering woodwork, coatings, flooring/tile/epoxy, and exterior systems |
| `/portfolio` | 82-photo curated archive with URL-synced category filters (`?category=`), **Gallery / Index** dual-view toggle, spotlight slideshow & synchronized lightbox |
| `/about` | Company story, profile ledger, hands-on crew slideshow, Alberta & British Columbia service areas & client feedback |
| `/contact` | Fort McMurray office details, drafting-grid Location Card (`Load Map` / Apple Maps link), and validated inquiry form (`?service=` pre-fill) |

## Scripts
```bash
npm install
npm run dev       # Start local dev server
npm run build     # Type-check and build production dist/
npm run preview   # Serve production dist/ locally
```

## Optional Environment Variables
Copy `.env.example` to `.env` if needed:
- `VITE_FORM_ENDPOINT` — Optional JSON `POST` endpoint (e.g., Formspree or custom API) for server-side enquiry submission. When unset, the Contact form validates inputs and prepares a formatted `mailto:info@khindaltd.com` draft with one-click copy support.
- `VITE_SITE_URL` — Production origin for canonical & `og:url` metadata (defaults to `https://khindaltd.com`).

## Hosting & SPA Fallback Configs Included
- **Netlify / Cloudflare Pages:** `public/_redirects`
- **Vercel:** `vercel.json`
- **Apache / cPanel:** `public/.htaccess`

## Verified Contact Information
- **Office:** 107-242C Powder Dr, Fort McMurray AB T9K 0B6, Canada
- **Phone:** +1 (780) 804-3245
- **Email:** info@khindaltd.com
- **Social:** [@khinda_ltd](https://www.instagram.com/khinda_ltd/)
- **Hours:** Monday to Friday 9:00 am to 6:00 pm; Weekends by appointment
