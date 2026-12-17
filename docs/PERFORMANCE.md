# Performance

The sites are static files behind nginx. There is no client-side data fetching on
first paint, no third-party script, no analytics and no external font request.
The work below removed the remaining weight and made the origin cheap to hit.

## What changed

**Route-level chunks.** `src/web/src/pages/registry.tsx` lazy-loads each page.
The home route no longer ships the Contact, Security, Brand, Changelog or Code
Arena code. `main.tsx` loads only the chunk for the current path before
hydration; `entry-server.tsx` preloads every page for the prerender pass.

**Language and page data split.** The old shared `content.ts` pulled every
route's copy and every icon into the initial chunk because the header imported
it. It is now split into `lib/site.ts`, `lib/content/home.ts`,
`lib/content/platform.ts`, `lib/content/graph.ts`, `lib/content/faq.ts` and
`lib/content/contact.ts`. The home page no longer downloads the Platform,
Contact or icon payload.

**No render-blocking CSS.** The prerender scripts read the one compiled
stylesheet and inline it into each page and the 404s, then remove the
`<link rel="stylesheet">`. Font preloads are emitted immediately after the
viewport meta, before the inline sheet, so the two faces start downloading at
the first bytes of the document. Lighthouse now reports no render-blocking
requests at all.

**Hydration is deprioritised.** The Farzan Arena prerender marks the module script and
its `modulepreload` links `fetchpriority="low"`. The document, CSS and fonts get
the first bandwidth; the HTML is already interactive as links and text, and the
React handlers arrive shortly after. This is what moved FCP from 1.7 s to
1.4–1.6 s in the lab.

**Subset fonts.** Fontsource packages were removed. The committed `.woff2`
files carry only the glyphs the sites use, split by script and clamped to the
variable ranges the CSS actually asks for. A language preloads two faces rather
than the whole family. See [`FONTS.md`](FONTS.md) for sizes and provenance.

**Caching.** Hashed assets under `/assets/` are `max-age=31536000, immutable`.
Public images and icons (favicon, brand SVGs, social card) are cached for 30
days; `robots.txt`, `sitemap.xml` and the web manifest for one hour. HTML stays
fresh in the browser but is a shared-cache candidate for five minutes:

```http
Cache-Control: public, max-age=0, s-maxage=300,
                stale-while-revalidate=86400, stale-if-error=86400
```

The prerendered HTML is small enough to serve from an edge cache; the long
`stale-while-revalidate` window lets Cloudflare answer while it revalidates.

**Real static responses.** Every route is a prerendered file. There is no SPA
fallback that returns `200` for a missing page, and nginx does not spend time
proxying HTML.

## Measured result

Production images, local Traefik/nginx stack, Lighthouse 12 mobile with
simulated slow 4G. These are lab numbers, not field data.

| Page | Performance | Accessibility | Best practices | SEO | FCP | LCP | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Farzan Arena, English | 98 | 100 | 100 | 100 | 1.6 s | 2.2 s | 0 | 272 KiB |
| Farzan Arena, Persian | 98 | 100 | 100 | 100 | 1.4 s | 2.4 s | 0 | 284 KiB |
| Studio, English | 100 | 100 | 100 | 100 | 1.4 s | 1.7 s | 0 | 182 KiB |
| Studio, Persian | 99 | 100 | 100 | 100 | 1.4 s | 1.8 s | 0 | 191 KiB |

Both sites score **1.0** on `render-blocking-resources` and
`uses-long-cache-ttl` in Lighthouse. The remaining Farzan Arena LCP gap is the webfont
swap: FCP lands at 1.4–1.6 s, then the variable body face finishes and repaints
the hero text. The alternative is `font-display: optional`, which
would keep a system fallback on slow first visits; that trade is not taken here.


Before this round the Farzan Arena English transfer was about 365 KiB and LCP 2.8 s;
the studio was 251 KiB. The remaining payload is the React runtime, the home
chunk and the two preloaded font faces.

Reproduce from the repository root:

```bash
cd src/web && npm run build
cd ../binchitects && npm run build
cd ../..
docker compose build web binchitects
docker compose up -d web binchitects

npx lighthouse@12 https://farzan.localhost:9443/ \
  --form-factor=mobile --screenEmulation.mobile \
  --throttling-method=simulate \
  --chrome-flags='--headless=new --no-sandbox --ignore-certificate-errors' \
  --only-categories=performance,accessibility,best-practices,seo
```

## Cloudflare

The origin advertises `s-maxage=300`, but it also sends `max-age=0` so browsers
always revalidate after a deploy. Cloudflare treats `max-age=0` as uncacheable
unless the Cache Rule overrides the edge TTL. Cloudflare also does not cache
HTML by default.

Create one Cache Rule for both hostnames:

- **Match**: the two hostnames, excluding `/api/`, `/assets/`, `/healthz` and
  any path containing a file extension (assets, sitemap, robots).
- **Cache eligibility**: *Eligible for cache*.
- **Edge TTL**: *Ignore cache-control header and use this TTL* — 2 hours on
  Free (the plan minimum), 5–15 minutes on Pro and above.
- **Browser TTL**: *Respect origin* — the HTML stays `max-age=0` and revalidates.

After a deploy, purge the HTML. The old document points at old hashed assets,
which the new image no longer contains. The full click-by-click guide, the
Free-plan Page Rules fallback, cache-key advice and verification commands are in
[`CLOUDFLARE.md`](CLOUDFLARE.md).

Cloudflare's own speed test measures the full path from its test location, not
the origin. If it still reports a slow first view:

1. Confirm the cache rule is matching (`cf-cache-status: HIT` after the first
   request, not `DYNAMIC`).
2. Purge after a deploy and test twice; the second request should be a hit.
3. Keep **Full (strict)** and **Always Use HTTPS** on. HTTP-to-HTTPS redirects
   are not part of the measured page load once the browser has the HSTS header.
4. Check the Cloudflare dashboard's **Speed → Observatory** for field data, not
   only the synthetic test. Lab scores of 96–100 still leave room for a distant
   network or a cold edge.

The site cannot make a cold first request faster than the origin's TTFB. On this
host nginx answers the prerendered HTML in single-digit milliseconds; the edge
cache removes the round trip for everyone after the first request.
