# Downhill Bikes & Accessories (demo site)

Spec site for Downhill Bikes & Accessories in Branson, MO. Astro, static output, plain CSS. Not the official site.

## Run it

```
npm install
npm run dev      # local preview
npm run build    # outputs to dist/
```

Cloudflare Pages: build command `npm run build`, output directory `dist`, auto-deploys on push to `main`.

## Edit content

- All text, prices, hours, reviews, trail links and nav live in `src/content/site.json`.
- Photos: drop the file in `src/assets/photos/`, then set that photo's `"src"` in the `photos` block of `site.json` (for example `"src": "hero.webp"`). Empty `src` shows a labelled placeholder (the hero shows plain brown).

## Demo protection

- `noindex, nofollow` meta tag on every page and `public/robots.txt` disallowing all crawlers.
- Footer note says it's a demo by Carter Horton.
- Put Cloudflare Access on both the custom domain and the `*.pages.dev` URL (done in the Cloudflare dashboard).
