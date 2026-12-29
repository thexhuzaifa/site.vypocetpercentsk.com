# site.vypocetpercentsk.com

Slovak article website about percentage calculations ("výpočet percent"): 12 articles with sources, interactive calculators (percent of a number, percentage share, percentage change, add/subtract %, discount, Slovak VAT/DPH 23 % / 19 % / 5 %, interest, CAGR, % ↔ ‰ conversion) and standard pages (About, Contact, Privacy & cookies, Terms, Editorial policy, HTML sitemap, 404, `sitemap.xml`, `robots.txt`).

No framework and no dependencies: a small Node script generates plain HTML into `public/`.

## Build

```bash
npm run build   # node build.mjs + link/SEO check (scripts/check-site.mjs)
npm start       # preview public/ locally
```

`public/` is committed, so the site can be hosted as-is:

- **Vercel:** import the repo; `vercel.json` already sets `npm run build` and the `public` output folder. The domain `site.vypocetpercentsk.com` is attached; at the DNS host add a CNAME record `site` pointing to the value Vercel shows in Project → Settings → Domains. The base URL lives in `SITE.url` (`src/site.mjs`).
- **Hostinger / any FTP host:** upload the contents of `public/` to `public_html/`.
- **Netlify / Cloudflare Pages:** build command `npm run build`, publish directory `public`.

## Structure

| Path | What |
| --- | --- |
| `src/articles/*.mjs` | One file per article (text, FAQ, sources, related articles). `{{calc:type}}` inserts a calculator. |
| `src/calculators.mjs` | Calculator markup; logic in `src/assets/app.js`. |
| `src/pages.mjs` | DPH calculator page, About, Contact, Privacy, Terms, Editorial policy, sitemap, 404. |
| `src/site.mjs` | Site settings (domain, e-mail, review date) and layout. |
| `src/assets/` | CSS, JS, favicon, OG image (`scripts/make-images.py` regenerates the PNGs). |

## Before going live

- Create the mailbox `kontakt@vypocetpercentsk.com` or change `SITE.email` in `src/site.mjs`.
- If you add AdSense or analytics, add a consent banner and update `/ochrana-osobnych-udajov/` and add `ads.txt` to `public/` (via `src/assets` + build).
- VAT rates were checked on 29 Dec 2026; re-check `src/articles/05-vypocet-dph.mjs` when the law changes and bump `updated`.
