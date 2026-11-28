# Deployment

The site is a static Vite build. `npm run build` writes plain HTML, CSS, JS, and WebP files to
`dist/`; there is no server, database, API route, or environment variable. Any static host works.

Build settings shared by every platform below:

| Setting | Value |
| --- | --- |
| Install command | `npm install` (or `npm ci`) |
| Build command | `npm run build` |
| Output / publish directory | `dist` |
| Node version | 20.19+ or 22.12+ |

The build runs `tsc -b` before Vite, so a TypeScript error fails the deploy instead of shipping.

Because this is a single page using hash anchors (`#menu`, `#contact`), no SPA rewrite rule is
required. A request for `/` serves `index.html`; nothing else needs a fallback.

---

## Option 1 — Vercel

**Dashboard**

1. Push the project to GitHub, GitLab, or Bitbucket.
2. In Vercel, **Add New → Project** and import the repository.
3. Vercel detects Vite. Confirm: framework **Vite**, build command `npm run build`, output directory
   `dist`.
4. **Deploy.** Every later push to the default branch redeploys; pull requests get preview URLs.

**CLI**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

Vercel serves `dist/` from its edge network, sets long-lived cache headers on hashed assets in
`/assets/`, and issues HTTPS automatically.

---

## Option 2 — Netlify

**Dashboard**

1. **Add new site → Import an existing project**, then pick the repository.
2. Set build command `npm run build` and publish directory `dist`.
3. Deploy.

**Drag and drop**

```bash
npm run build
```

Then drop the `dist` folder onto <https://app.netlify.com/drop>. Useful for a quick client preview
link without connecting a repo.

**CLI**

```bash
npm i -g netlify-cli
netlify deploy --build           # draft URL
netlify deploy --build --prod    # production
```

If you later add a client-side router, add a `public/_redirects` file containing `/* /index.html 200`.
It is not needed today.

---

## Option 3 — Cloudflare Pages or GitHub Pages

- **Cloudflare Pages:** connect the repo, framework preset **Vite**, build command `npm run build`,
  output directory `dist`.
- **GitHub Pages:** works for a project site at `https://<user>.github.io/<repo>/` only after setting
  `base: '/<repo>/'` in `vite.config.ts` and rebuilding. A custom domain or a root-level
  `username.github.io` repository avoids that step. Since `index.html` uses root-absolute asset paths
  (`/favicon.svg`, `/og-image.webp`), a subpath deploy also needs those references adjusted.

---

## Custom domain and HTTPS

1. Add the domain in the host's dashboard (Vercel: **Settings → Domains**; Netlify: **Domain
   management**).
2. Point DNS as instructed — usually an `A`/`ALIAS` record for the apex and a `CNAME` for `www`.
3. Wait for certificate provisioning; all three hosts issue and renew TLS automatically.
4. Pick one canonical host (`https://www.example.com` or the apex) and redirect the other to it.

HTTPS matters beyond trust here: the WhatsApp handoff and clipboard-free form flow rely on modern
browser APIs that are restricted on insecure origins.

---

## Before going live on a real restaurant

The current content is intentionally fictional. Work through this list before handing the site to a
client:

- [ ] Replace phone, WhatsApp number, email, and address in `src/data/site.ts`. The WhatsApp number
      must be digits only, in international format, with no `+` or spaces.
- [ ] Replace hours in `src/data/site.ts` and remove `hoursNote`.
- [ ] Replace the menu, prices, and dietary tags in `src/data/menu.ts`; confirm allergens with the
      restaurant rather than trusting sample tags.
- [ ] Swap signature dishes and gallery captions for the client's own photography, updating
      `src/data/images.ts`, `scripts/prepare-images.py`, and `ATTRIBUTIONS.md`.
- [ ] Remove demo labels: `DemoBadge` usages, `demoLabel`/`demoNotice` in `src/data/site.ts`, the
      testimonial disclaimer, and the gallery and map footnotes.
- [ ] Update `<title>`, meta description, Open Graph tags, and the canonical URL in `index.html`.
- [ ] Update `public/robots.txt` and `public/sitemap.xml` with the real domain.
- [ ] Replace `public/og-image.webp` with a licensed photo of the real venue or its food.
- [ ] Swap the `WebSite` JSON-LD for `Restaurant` structured data with genuine name, address, phone,
      opening hours, and menu URL — only once those details are true.
- [ ] Confirm image licensing covers commercial use for every photograph.
- [ ] Re-run `npm run check` and re-run the Playwright review at desktop, tablet, and mobile widths.

Search engines will index the demo if you publish it before this cleanup. Keep `noindex` in place
(change the robots meta tag in `index.html`) if the URL is a public preview you do not want ranked.

---

## Verification after deploy

Open the deployed URL and check:

1. Hero image loads and the CTAs work; tab order starts with the skip link.
2. Menu tabs switch categories; `aria-pressed` follows the active tab.
3. Gallery images open the lightbox, arrow keys navigate, `Escape` closes and returns focus.
4. Contact form shows inline errors on empty submit, then opens WhatsApp with a filled message.
5. Mobile menu opens, closes on navigation, and anchors land below the fixed header.
6. Browser console is clean and no requests 404.
7. `https://<domain>/robots.txt`, `/sitemap.xml`, `/og-image.webp`, and `/favicon.svg` all resolve.
8. Share the URL in a chat app to confirm the Open Graph card renders.
