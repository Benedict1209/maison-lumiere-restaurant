# Maison Lumière — Restaurant Website

A single-page restaurant website built as a front-end portfolio demonstration: editorial
typography, a warm ivory-and-burgundy palette, a working WhatsApp enquiry flow, and a responsive
layout from 390 px to 1440 px.

**Maison Lumière is a fictional restaurant.** The menu, prices, hours, testimonials, address, and
phone number are illustrative sample content, and the photography is stock imagery rather than
pictures of a real venue. Demo labels appear in the hero, menu, gallery, testimonials, and contact
sections so no visitor can mistake the site for a live business.

---

## Features

- **Seven anchored sections** — Hero, The House, The Menu, Signature Plates, Gallery, Testimonials, Visit
- **Tabbed menu** with four categories, prices, and dietary tags (`aria-pressed` tabs, keyboard operable)
- **Nine-image bento gallery** with a `<dialog>`-based lightbox (escape to close, focus returned on exit)
- **WhatsApp enquiry form** — validates locally, then opens `wa.me` with the message pre-written; no network request, no storage, no backend
- **Fixed header** with scroll-spy navigation and a **mobile menu** built on native `<dialog>`
- **Responsive from 390 px to 1440 px**, with a floating WhatsApp button
- **Accessibility-first**: semantic landmarks and heading order, skip link, visible focus states, labelled fields with inline errors, contrast-checked text
- **Performance-minded**: no CSS-in-JS, no icon/animation/router dependency, a single font request — ~85 kB gzipped JS and ~9 kB gzipped CSS
- **SEO-ready**: title, meta description, canonical URL, Open Graph/Twitter cards, `robots.txt`, `sitemap.xml`, structured data
- **Content separated from presentation**: every section reads from `src/data/`, so rebranding it for a real restaurant is an editing job, not a rewrite

---

## Technology stack

| Layer | Choice |
| --- | --- |
| UI library | React 19 |
| Language | TypeScript 7.0 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 (CSS-first `@theme` tokens) |
| Linting | Oxlint |
| Fonts | Fraunces + Inter (Google Fonts, `display=swap`) |
| Imagery | Responsive WebP via `<picture>`, explicit `width`/`height` |
| Hosting | Any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages) |

**Runtime dependencies:** `react`, `react-dom`, `tailwindcss` — nothing else. No UI kit, animation
library, icon package, router, or form backend.

---

## Installation

Requires **Node.js 20.19+** (or 22.12+) and npm.

```bash
git clone https://github.com/<your-username>/maison-lumiere-restaurant.git
cd maison-lumiere-restaurant
npm install
npm run dev        # http://localhost:5173
```

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | `tsc -b` only |
| `npm run lint` | Oxlint |
| `npm run check` | typecheck → lint → build |

Production output lands in `dist/` and is static: **no server, database, or environment variables
are required.** Deploy steps are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

### Environment variables

This project uses none. If you add any, create a local `.env` file — it is git-ignored, and only
`.env.example` may be committed.

---

## Screenshots

> **Placeholder** — drop real captures into `screenshots/` and uncomment the rows below.

| Preview | Description |
| --- | --- |
| ![Hero — desktop 1440×900](screenshots/hero-desktop.png) | Fixed header, concept statement, demo badge, CTAs |
| ![Menu section with tab switching](screenshots/menu-tabs.png) | Four categories, prices, dietary tags |
| ![Gallery bento grid and lightbox](screenshots/gallery-lightbox.png) | Nine-image grid with keyboard-accessible lightbox |
| ![Contact section and WhatsApp form](screenshots/contact-form.png) | Fictional address, sample hours, enquiry handoff |
| ![Mobile layout at 390×844](screenshots/mobile-390.png) | Mobile menu, stacked layout, floating WhatsApp button |

Generate them with the bundled QA script:

```bash
npm run preview -- --port 4319
node scripts/qa/review.cjs    # section screenshots to your temp folder
```

---

## Project structure

```
src/
├── App.tsx                  page assembly
├── main.tsx                 entry point
├── components/
│   ├── layout/              SiteHeader, MobileMenu, SiteFooter, WhatsAppFab
│   ├── sections/            Hero, About, MenuSection, SignatureDishes,
│   │                        Gallery, Testimonials, Contact, ContactForm, LocationMap
│   └── ui/                  Button, Container, SectionHeading, SmartImage, Reveal,
│                            Lightbox, Logo, Marquee, badges, icons
├── data/                    site, menu, dishes, gallery, testimonials, image map
├── hooks/                   useScrollSpy, useBodyScrollLock
├── lib/                     cn, buttonStyles, format, whatsapp
├── styles/index.css         design tokens, base styles, utilities, motion, dialog styling
└── types/index.ts           shared content types
```

---

## What's on the page

| Section | Anchor | Contents |
| --- | --- | --- |
| Hero | `#top` | Concept statement, demo badge, two CTAs, illustrative photography, key facts strip |
| The house | `#about` | Brand story, three principles, chef's note, layered imagery |
| The menu | `#menu` | Four categories (Entrées, Plates, Desserts, Drinks) with tab switching, prices, dietary tags |
| Signature plates | `#signatures` | Three featured dishes, explicitly framed as illustrative favourites |
| The room & the plate | `#gallery` | Nine-image bento grid with keyboard-accessible lightbox |
| Kind words | `#testimonials` | Sample quotes, labelled as demo content, no ratings or review markup |
| Visit | `#contact` | Fictional address, sample hours, illustrative map, and a WhatsApp enquiry form |

### The WhatsApp flow

The contact form performs no network request and stores nothing. On submit it validates the fields
locally, then opens `https://wa.me/<number>?text=<message>` in a new tab with the name, party size,
date, time, and note already written out. The visitor still presses send inside WhatsApp, so nothing
is transmitted by the site itself.

---

## Customising for a real client

| Change | File |
| --- | --- |
| Restaurant name, tagline, nav, phone, WhatsApp number, email, address, hours | `src/data/site.ts` |
| Menu categories, dishes, prices, dietary tags | `src/data/menu.ts` |
| Signature plates | `src/data/dishes.ts` |
| Gallery images and captions | `src/data/gallery.ts` |
| Sample quotes | `src/data/testimonials.ts` |
| Photography paths, dimensions, `srcset` widths, alt text | `src/data/images.ts` |
| Colours, fonts, type scale, motion, reveal/lightbox styles | `src/styles/index.css` (`@theme` block) |
| Title, description, Open Graph, canonical URL, structured data | `index.html` |
| Crawl and sitemap URLs | `public/robots.txt`, `public/sitemap.xml` |
| Social share card | `public/og-image.webp` |
| Favicon | `public/favicon.svg` |

Two notes for a real launch:

1. Replace the fictional phone, WhatsApp number, email, and address in `src/data/site.ts`. The
   WhatsApp number must be in international format with no `+`, spaces, or dashes.
2. Remove the demo labels once content is real: `DemoBadge` usages, the demo notices in
   `src/data/site.ts`, the testimonial disclaimer, and the gallery footnote. If the site becomes a
   real business, swap the neutral `WebSite` JSON-LD in `index.html` for `Restaurant` markup with
   genuine details.

### Photography

The current image set is illustrative Unsplash photography, resized to fixed crops and re-encoded as
WebP. Sources are listed in [ATTRIBUTIONS.md](ATTRIBUTIONS.md).

To regenerate from scratch, edit the source list in `scripts/prepare-images.py` and run:

```bash
python scripts/prepare-images.py
```

The script is idempotent, caches downloads, and writes both responsive widths plus the Open Graph
card. Keep `src/data/images.ts` in sync with whatever files it produces.

---

## Design and engineering notes

**Typography.** Fraunces (variable, optical sizing) for display copy and Inter for body text, loaded
from Google Fonts with `display=swap`. Headline rhythm comes from a small set of utilities in
`index.css` (`display-1`…`display-3`, `eyebrow`, `leader`) rather than ad-hoc font sizes.

**Colour.** Ivory, cream, ink, burgundy, terracotta, gold, and olive are defined as Tailwind v4
`@theme` tokens, so utilities such as `text-burgundy` and `border-gold/40` stay consistent.

**Motion.** Reveal-on-scroll uses one `IntersectionObserver` per element via `<Reveal>`, with
`prefers-reduced-motion` short-circuiting everything to visible. Transitions are CSS-driven; there is
no animation library.

**Images.** `<SmartImage>` renders `<picture>` with WebP sources at two widths, explicit
`width`/`height` to prevent layout shift, lazy loading by default, and `priority` for the hero. Alt
text is authored per asset in `src/data/images.ts` — decorative duplicates are marked `alt=""`.

**Accessibility.** Semantic landmarks and heading order, a skip link, visible focus states,
`aria-pressed` menu tabs, a `<dialog>`-based mobile menu and lightbox with escape handling and
focus return, labelled form fields with inline errors, and contrast-checked text colours.

**SEO.** Descriptive title and meta description, canonical URL, Open Graph and Twitter cards,
`robots.txt`, `sitemap.xml`, and neutral `WebSite` structured data. No review, rating, price-range,
or local-business markup is published, because none of the business details are real.

**Performance.** No runtime CSS-in-JS, no icon or animation dependencies, and a single font request.
The production bundle is roughly 85 kB of gzipped JavaScript and 9 kB of gzipped CSS, plus WebP
imagery.

---

## QA

The layout was reviewed with Playwright at 1440 × 900, 834 × 1112, and 390 × 844, with no console
errors, page errors, or failed requests. Interaction checks cover the skip link, menu tabs, lightbox
open/navigate/close, form validation, the WhatsApp handoff (including the generated message body),
mobile menu behaviour, and anchor offsets under the fixed header.

The two review scripts are kept in `scripts/qa/` but are not project dependencies. To re-run them:

```bash
npm i -D playwright
npx playwright install chromium
node scripts/qa/test-interactions.cjs   # pass/fail interaction report
node scripts/qa/review.cjs             # section screenshots to your temp folder
```

Both expect a preview server on `http://localhost:4319` (`npm run preview -- --port 4319`).

---

## License / credits

Photography: [Unsplash](https://unsplash.com) contributors, used under the Unsplash License — see
[ATTRIBUTIONS.md](ATTRIBUTIONS.md). Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces)
and [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts.

Concept, design, and build: portfolio demonstration. Not affiliated with any real restaurant.
