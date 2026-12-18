# Binchitects — three sites, one repository

The public sites for **Binchitects**, in English and Persian:

- **[binchitects.com](https://binchitects.com)** — the studio: a one-page
  statement about community, open-source development and the long run.
- **[farzan.binchitects.com](https://farzan.binchitects.com)** — the product:
  **Farzan Arena**, the self-hosted AI platform, with **Core Intel**, its code
  index. Warm and rounded by design.
- **[code-arena.binchitects.com](https://code-arena.binchitects.com)** —
  **Code Arena**, the open-source coding agent and IDE. Sharp and exact by
  design.

All three front ends are React + TypeScript + Vite, built as static files and
served by unprivileged nginx images. Persian lives under `/fa` and mirrors the
layout right-to-left. The Farzan site adds a .NET 10 minimal API for the contact
form and the changelog. Four images, built from this repository, deployed
together.

> The product was previously called Argus. `argus.binchitects.com` is retired
> with no redirect. The .NET namespace `Argus.Site.Api` keeps its old name
> internally.

<p align="center">
  <img src="docs/screenshots/farzan-home.png" alt="The Farzan Arena home page: the owl-in-A seal, a rounded teal call to action and a calm chalk-paper layout" width="100%">
</p>

<p align="center">
  <img src="docs/screenshots/code-arena-home.png" alt="The Code Arena home page: a terminal session, the agent trace and the IDE plate in a sharp, exact layout" width="100%">
</p>

```
  browser ──► traefik :443 ──► binchitects (nginx)  ──► studio page
     │            │
     │            ├──────────► code-arena (nginx) ──► Code Arena site
     │            │
     │            └──────────► web (nginx) ────────► api (.NET 10)
     │                           │  /api proxy          │
     │                           └──────────────────────┘
     │                                                     ▼
     └── :80 redirects to :443                    /data/contact-requests.jsonl
```

The sites run the way the product does: on your own hardware. They have no
third-party runtime code (no analytics, no external font host, no database
server) and run the same with or without a CDN in front. The API has **no NuGet
packages**, so it builds without a package feed; the web images still need npm
at build time.

---

## Quick start

```bash
cp .env.example .env
# put the certificate and key at the paths named in .env
docker compose up -d --build      # or `docker compose up --build` to watch it
```

Traefik serves all three domains over the TLS certificate you supply. Open
<https://farzan.binchitects.com>, <https://code-arena.binchitects.com> and
<https://binchitects.com>. For a local trial with a self-signed certificate on
`.localhost`, see [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md#4-a-local-trial).

```bash
docker compose logs -f edge     # the edge
docker compose logs -f          # all containers
docker compose down             # stop
docker compose down -v          # stop and remove the contact-request volume
```

## Screens

| | |
|---|---|
| ![Farzan Arena home](docs/screenshots/farzan-home.png) | ![Farzan Arena in Persian](docs/screenshots/farzan-home-fa.png) |
| ![Core Intel](docs/screenshots/core-intel.png) | ![The brand page](docs/screenshots/brand.png) |
| ![Code Arena home](docs/screenshots/code-arena-home.png) | ![Code Arena security](docs/screenshots/code-arena-security.png) |
| ![The studio page](docs/screenshots/binchitects.png) | |

## Production: three domains

1. **DNS** — `A` (and `AAAA`, if you have it) records for
   `farzan.binchitects.com`, `code-arena.binchitects.com` and `binchitects.com`
   pointing at the host. Ports 80
   and 443 reachable.
2. **Certificate** — one certificate and key covering all three names as SANs, at
   `deploy/tls/fullchain.pem` and `deploy/tls/privkey.pem` (or point
   `TLS_CERT_FILE` / `TLS_KEY_FILE` elsewhere).
3. **Environment** — copy `.env.example` to `.env` and set:

   ```dotenv
   FARZAN_DOMAIN=farzan.binchitects.com
   CODE_ARENA_DOMAIN=code-arena.binchitects.com
   BINCHIECTS_DOMAIN=binchitects.com
   TLS_CERT_FILE=./deploy/tls/fullchain.pem
   TLS_KEY_FILE=./deploy/tls/privkey.pem
   IP_HASH_SALT=<openssl rand -hex 32>
   ADMIN_TOKEN=<openssl rand -hex 32>          # optional, enables the CSV export
   ```

4. **Up**:

   ```bash
   docker compose up -d --build
   ```

   Traefik terminates TLS with that certificate for every hostname, routes each
   to its image, and redirects HTTP to HTTPS. The API is never published; only
   80/443 are. Behind Cloudflare, `CF-Ray` requests are served directly over the
   proxied HTTP hop, so Flexible or a tunnel on port 80 does not loop; Full
   (strict) is still the recommended mode. Certificate renewal is yours: replace
   the files and `docker compose restart edge`.
   See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for the certificate check,
   local trial, backups and hardening, and [`docs/SEO.md`](docs/SEO.md) for the
   Search Console, sitemap and content checklist.

## Local development

Prerequisites: .NET 10 SDK, Node 22+, Docker (for images only).

```bash
# terminal 1 — the API
dotnet run --project src/api/Argus.Site.Api.csproj --urls http://127.0.0.1:5080

# terminal 2 — the Farzan Arena app with hot reload
cd src/web
npm ci
npm run dev            # http://127.0.0.1:5173, proxies /api to :5080

# terminal 3 — the studio site
cd src/binchitects
npm ci
npm run dev            # http://127.0.0.1:5174

# terminal 4 — Code Arena
cd src/code-arena
npm ci
npm run dev            # http://127.0.0.1:5175
```

`make dev-api`, `make dev-web`, `make dev-bin` and `make dev-ca` do the same from the root.

The API stores contact requests under `src/api/data/` in development and at
`/data` in the container. Change it with `Site__DataDirectory`.

## Tests

```bash
cd src/web && npm test          # 19 unit/component tests (Vitest + Testing Library)
cd src/code-arena && npm test   # 12 tests for Code Arena
cd src/binchitects && npm test  # 5 tests for the studio page
dotnet build                    # the API builds with zero packages
tests/smoke/api.sh              # against a running stack (API endpoints)
tests/smoke/web.sh              # against a running stack (static routes + proxy)
tests/smoke/code-arena.sh       # against a running stack (Code Arena)
tests/smoke/binchitects.sh      # against a running stack (the studio site)
make test                       # all type-checks, tests and builds
make smoke                      # all four smoke scripts, after `docker compose up -d`
```

The smoke scripts use `curl` only and can be pointed anywhere with `BASE_URL`.
For the local self-signed stack, add `CURL_OPTS=-k`:

```bash
CURL_OPTS=-k make smoke
```

Or point one script at the edge directly:

```bash
BASE_URL=https://farzan.localhost:9443 \
CURL_OPTS="-k --resolve farzan.localhost:9443:127.0.0.1" \
  tests/smoke/web.sh
```

## Configuration

| Variable | Default | What it does |
|---|---|---|
| `FARZAN_DOMAIN` | `farzan.binchitects.com` | Host Traefik routes to Farzan Arena |
| `CODE_ARENA_DOMAIN` | `code-arena.binchitects.com` | Host Traefik routes to Code Arena |
| `BINCHIECTS_DOMAIN` | `binchitects.com` | Host Traefik routes to the studio |
| `TLS_CERT_FILE` | `./deploy/tls/fullchain.pem` | Certificate covering all names |
| `TLS_KEY_FILE` | `./deploy/tls/privkey.pem` | Its private key |
| `HTTP_PORT` | `80` | Traefik HTTP entrypoint on the host |
| `HTTPS_PORT` | `443` | Traefik HTTPS entrypoint on the host |
| `DOCKER_SOCKET` | `/var/run/docker.sock` | Rootless Docker uses a user socket |
| `IP_HASH_SALT` | empty | Salt for the stored hash of a request's address |
| `ADMIN_TOKEN` | empty | Enables `GET /api/admin/leads`; empty = disabled (404) |
| `CONTACT_WEBHOOK_URL` | empty | Optional Slack/Teams/CRM webhook for each enquiry |
| `GITHUB_TOKEN` | empty | Lifts GitHub's anonymous rate limit on the changelog |
| `CONTACT_PERMIT_LIMIT` | `5` | Contact requests per address per window |
| `CONTACT_WINDOW_MINUTES` | `10` | Length of that window |
| `IMAGE_TAG` | `local` | Tag for the built images |

All settings are standard ASP.NET configuration, so anything under `Site:` can
also be set with `Site__Name=value` (for example `Site__ContactPermitLimit=3`).

## API

| Method | Path | Notes |
|---|---|---|
| `GET` | `/healthz` | Liveness only; no detail |
| `GET` | `/api/health` | JSON: status, version, per-check health |
| `POST` | `/api/contact` | Validate, store, optionally forward; `201`, `400`, `429` |
| `GET` | `/api/releases` | Cached GitHub releases, built-in fallback |
| `GET` | `/api/admin/leads?limit=200` | CSV; needs `X-Admin-Token`; disabled unless configured |

Contact requests are appended as one JSON object per line to
`/data/contact-requests.jsonl` (durable append, file locked per write). Addresses
are stored only as a truncated SHA-256 hash. One damaged line never hides the
others.

Back up the volume:

```bash
docker compose exec -T api cat /data/contact-requests.jsonl > contact-requests-$(date +%F).jsonl
# or
docker run --rm -v farzan-site_site-data:/data -v "$PWD":/backup alpine \
  tar -czf /backup/site-data-$(date +%F).tar.gz -C /data .
```

## Repository

```
src/
  api/                 .NET 10 minimal API (no packages)
    Configuration/     SiteOptions, bound from the "Site" section
    Data/              the append-only contact store
    Features/          contact, releases, admin, health endpoints
    Releases/          GitHub feed with cache and fallback
    Dockerfile
  web/                 Farzan Arena — React 19 + TypeScript + Vite
    src/components/    layout, UI, brand mark and seal, product plates
    src/pages/         home, platform, code arena, core intel, security,
                       changelog, contact, privacy, brand, 404
    src/lib/           content, SEO, helpers
    public/brand/      the owl mark as downloadable SVG
    scripts/           route-meta prerender, sitemap, robots
    Dockerfile, nginx.conf
  code-arena/          Code Arena — React 19 + TypeScript + Vite, no API
    src/pages/         home, features, install, security, farzan arena,
                       privacy, 404
    Dockerfile, nginx.conf
  binchitects/         the studio — React 19 + TypeScript + Vite, one page
    src/lib/site.ts    the links between the sites and GitHub
    public/            favicon, app icons, social card, sitemap, robots
    Dockerfile, nginx.conf
tools/og/              headless-Chrome renderer for the 1200×630 social cards
tests/smoke/           curl checks for every service
deploy/traefik/        the shared TLS certificate configuration
deploy/tls/            your certificate and key (gitignored)
docker-compose.yml     Traefik, the three sites and the API
docs/DEPLOYMENT.md     DNS, TLS, local trial, backups, updates, hardening
docs/SEO.md            indexing, hreflang, structured data, content and links
docs/PERFORMANCE.md    payload, caching, measured lab scores
docs/CLOUDFLARE.md     Cache Rules, Page Rules fallback, verification
docs/FONTS.md          subset fonts, variable ranges, licenses, regeneration
```

## Design

One system, two temperaments. The sites are set as printed matter: paper, ink,
numbered chapters, marginal notes and figure captions. Archivo carries the
claims; IBM Plex Sans and Mono carry the record; Vazirmatn carries Persian.

- **Farzan Arena** is the friendly half: rounded corners, pill buttons, softer
  headlines, light rules and gentle depth, on a green-tinted chalk paper.
- **Code Arena** is the exact half: square corners, hairline rules, heavy
  tight headlines and dense plates. It is built for people who read diffs.
- **Binchitects** is the publisher half: red-orange on black, stamped into the
  page.

The brand is an **owl drawn in the letter A**: a navy tile, a teal A, white eyes
with amber irises. The product seal sets it inside a 180-tick dial. A
six-band spectrum (teal, blue, green, violet, amber, rose) marks kinds of work
in Core Intel, the trace and the system plate. There are no glows or glass in
the interface.

## Performance

All three sites are prerendered, route-split and self-hosted, with no third-party
script on the page. The compiled stylesheet is inlined during prerender, so no
CSS request blocks the first paint. Page copy is split by route as well as by
language. The two prefetched font faces are subset to the glyphs the sites use,
and HTML carries a five-minute shared-cache TTL so an edge can answer without
going back to the origin.

Lighthouse 12, mobile, simulated slow 4G, against `vite preview` of the built sites (no nginx compression, so real transfer is smaller):

| Page | Performance | Accessibility | SEO | LCP | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| Farzan Arena, English | 95 | 96 | 100 | 2.9 s | 243 KiB |
| Farzan Arena, Persian | 92 | 96 | 100 | 3.1 s | 280 KiB |
| Code Arena, English | 96 | 100 | 100 | 2.7 s | 211 KiB |
| Studio, English | 99 | 95 | 100 | 2.0 s | 169 KiB |

These are lab numbers on one host, not field data. Desktop scores are 100 for performance and SEO on every site. The first request after a
deploy still pays the origin round trip; after that Cloudflare can serve the
HTML from cache. [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md) has the exact
headers, the Cache Rule, the measurement commands and the remaining payload
breakdown. [`docs/FONTS.md`](docs/FONTS.md) explains the font subsets.

## Two languages

All three sites ship in **English** and **Persian**:

- English lives at the root (`/`, `/platform`, …); Persian lives under `/fa`
  (`/fa`, `/fa/platform`, …).
- The masthead carries a small `EN / فا` switch. It maps the current page to the
  other language, preserving the query and hash.
- Persian is set in **Vazirmatn**, with `dir="rtl"` and logical CSS properties,
  so the whole layout mirrors: the masthead, the chapter rails, the tables, the
  forms and the plates. Code and technical tool names stay Latin and LTR.
- Every route has a Persian title and description in `src/web/src/routes.json`;
  the build generates `/fa` shells with `lang="fa"`, `dir="rtl"`, `hreflang`
  alternates and a bilingual sitemap.
- The studio site prerenders both `/` and `/fa`, with the same alternates and a
  bilingual sitemap.
- Persian release notes on `/fa/changelog` are shown in their source language
  (English), because they come from GitHub; the interface around them is
  translated.
- Every page is server-rendered, every unknown path is a real `404`, and both
  sitemaps carry `hreflang` alternates. See [`docs/SEO.md`](docs/SEO.md) for the
  indexing checklist and the honest version of “rank first”.

## Brand

The mark is a file as well as a component:

- [`src/web/public/brand/farzan-mark.svg`](src/web/public/brand/farzan-mark.svg)
- [`src/code-arena/public/brand/code-arena-mark.svg`](src/code-arena/public/brand/code-arena-mark.svg)
- [`src/web/public/favicon.svg`](src/web/public/favicon.svg)
- [`src/web/public/og.png`](src/web/public/og.png)
- [`src/code-arena/public/og.png`](src/code-arena/public/og.png)
- [`src/binchitects/public/favicon.svg`](src/binchitects/public/favicon.svg)
- [`src/binchitects/public/og.png`](src/binchitects/public/og.png)

The publisher is **Binchitects**, which keeps a team dedicated to open-source
development. The home page carries a full red-orange-on-black publisher band
with the wordmark held between two code braces and the way into the repository,
the contributing guide and the issues; `/brand` repeats it as a black card
inside the publisher chapter, beside the identity.

`/brand` on the site is the specimen page: sizes, the seal, the lockup, the
palette and the usage rules.

Accessibility: keyboard-first, visible focus, a skip link, labelled fields,
error text tied with `aria-describedby`, native details for the FAQ, a
prefers-reduced-motion path, and text pairs that meet WCAG AA on their surfaces.

## Licence

The site's own source is not the product's source. Farzan Arena, Core Intel,
Code Arena and their marks are trademarks of Binchitects. Farzan Arena is
AGPL-3.0-only, or commercially licensed with royalties — see the
[product's licensing](https://github.com/Binchitects/farzan/blob/main/LICENSING.md).
Code Arena has its own repository and licence, linked from its site.
