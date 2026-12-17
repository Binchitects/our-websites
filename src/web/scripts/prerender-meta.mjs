/// <reference types="vite/client" />
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { render } from '../.ssr/entry-server.js'
import path from 'node:path'

/**
 * Builds the static shells a crawler and a link preview see: one index.html per
 * route and language with that route's title, description and canonical URL,
 * plus a sitemap and robots.txt. The app still renders on the client.
 */
const DIST = path.resolve('dist')
const ORIGIN = 'https://farzan.binchitects.com'

const routes = JSON.parse(await readFile(path.resolve('src/routes.json'), 'utf8'))
const escape = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const assetFiles = await readdir(path.join(DIST, 'assets'))
const cssFile = assetFiles.find((file) => file.endsWith('.css'))
if (!cssFile) throw new Error('No compiled stylesheet was found in dist/assets.')
const css = (await readFile(path.join(DIST, 'assets', cssFile), 'utf8')).replace(/<\/style/gi, '<\\/style')

/** Inline the one stylesheet so no CSS request blocks the first paint. */
function inlineCss(html) {
  const inlined = html.replace(/<link\s+[^>]*rel="stylesheet"[^>]*>/, `<style>${css}</style>`)
  if (inlined === html) throw new Error('Could not inline the compiled stylesheet.')
  return inlined
}

let template = inlineCss(await readFile(path.join(DIST, 'index.html'), 'utf8'))
// Text and fonts come first; hydration can finish a little later.
template = template
  .replace(/<script type="module"/g, '<script type="module" fetchpriority="low"')
  .replace(/<link rel="modulepreload"/g, '<link rel="modulepreload" fetchpriority="low"')
const font = (prefix) => assetFiles.find((file) => file.startsWith(prefix) && file.endsWith('.woff2'))

function preloads(lang) {
  const names =
    lang === 'fa'
      ? ['vazirmatn-arabic', 'archivo']
      : ['plex-sans', 'archivo']
  return names
    .map(font)
    .filter(Boolean)
    .map(
      (file) =>
        `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin fetchpriority="high" />`,
    )
    .join('\n    ')
}
const localized = (route, lang) => (lang === 'fa' ? (route.path === '/' ? '/fa' : `/fa${route.path}`) : route.path)

async function withMeta(html, route, lang) {
  const local = lang === 'fa' ? route.fa : route
  const title = escape(local.title)
  const description = escape(local.description)
  const url = `${ORIGIN}${localized(route, lang)}`
  const en = `${ORIGIN}${route.path}`
  const fa = `${ORIGIN}${route.path === '/' ? '/fa' : `/fa${route.path}`}`

  html = html.replace(/<html\s+[^>]*>/, `<html lang="${lang}" dir="${lang === 'fa' ? 'rtl' : 'ltr'}" data-theme="dark">`)
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)

  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${description}" />`)
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)

  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`)
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${description}" />`)
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`)
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${lang === 'fa' ? 'Farzan Arena — جغدی در حرف A با دو چشم کهربایی روی زمینهٔ سرمه‌ای، کنار تیتر «هوشمندی، داخل خانهٔ خودتان».' : 'Farzan Arena — the owl in the letter A, two amber eyes, on a navy panel beside the headline: Intelligence, kept in-house.'}" />`,
  )
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`)
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${description}" />`)

  const markup = await render(localized(route, lang))
  html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
  if (!html.includes(`<div id="root">${markup}</div>`)) {
    throw new Error(`Could not render ${localized(route, lang)} into its shell.`)
  }

  const viewport = html.match(/<meta\s+name="viewport"[^>]*>/)
  if (!viewport) throw new Error(`No viewport tag for ${localized(route, lang)}.`)
  html = html.replace(viewport[0], `${viewport[0]}\n    ${preloads(lang)}`)

  const alternates = [
    `<link rel="alternate" hreflang="en" href="${en}" />`,
    `<link rel="alternate" hreflang="fa" href="${fa}" />`,
    `<link rel="alternate" hreflang="x-default" href="${en}" />`,
    `<meta property="og:locale" content="${lang === 'fa' ? 'Farzan Arena — جغدی در حرف A با دو چشم کهربایی روی زمینهٔ سرمه‌ای، کنار تیتر «هوشمندی، داخل خانهٔ خودتان».' : 'Farzan Arena — the owl in the letter A, two amber eyes, on a navy panel beside the headline: Intelligence, kept in-house.'}" />`,
    `<meta property="og:locale:alternate" content="${lang === 'fa' ? 'Farzan Arena — جغدی در حرف A با دو چشم کهربایی روی زمینهٔ سرمه‌ای، کنار تیتر «هوشمندی، داخل خانهٔ خودتان».' : 'Farzan Arena — the owl in the letter A, two amber eyes, on a navy panel beside the headline: Intelligence, kept in-house.'}" />`,
  ].join('\n    ')
  const crumbs = [{ name: lang === 'fa' ? 'خانه' : 'Home', url: `${ORIGIN}${lang === 'fa' ? '/fa' : '/'}` }]
  if (route.path !== '/') crumbs.push({ name: local.title.split(/ [—|] /)[0], url })
  const page = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': route.path === '/' ? 'WebPage' : 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: local.title,
        description: local.description,
        inLanguage: lang,
        isPartOf: { '@id': `${ORIGIN}/#website` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      },
    ],
  }).replace(/</g, '\\u003c')
  html = html.replace('</head>', `  ${alternates}\n    <script type="application/ld+json">${page}</script>\n  </head>`)

  if (!html.includes(`rel="canonical" href="${url}"`)) {
    throw new Error(`Could not set the canonical URL for ${localized(route, lang)}.`)
  }

  return html
}

for (const route of routes) {
  for (const lang of ['en', 'fa']) {
    const html = await withMeta(template, route, lang)
    const local = localized(route, lang)
    if (local === '/') {
      await writeFile(path.join(DIST, 'index.html'), html)
    } else {
      const directory = path.join(DIST, local.replace(/^\//, ''))
      await mkdir(directory, { recursive: true })
      await writeFile(path.join(directory, 'index.html'), html)
    }
  }
}

// The 404 page is served with a real 404 status by nginx; keep it out of the index.
for (const lang of ['en', 'fa']) {
  const routePath = lang === 'fa' ? '/fa/404' : '/404'
  const title = escape(lang === 'fa' ? 'صفحه پیدا نشد — Farzan Arena' : 'Page not found — Farzan Arena')
  const description = escape(
    lang === 'fa' ? 'آن صفحه وجود ندارد. از پلتفرم، Code Arena، Core Intel یا کد منبع شروع کنید.' : 'That page does not exist. Start from the platform, Code Arena, Core Intel, or the source.',
  )
  const url = `${ORIGIN}${routePath}`
  const markup = await render(routePath)

  let html = template
    .replace(/<html\s+[^>]*>/, `<html lang="${lang}" dir="${lang === 'fa' ? 'rtl' : 'ltr'}" data-theme="dark">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${description}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, '')
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${description}" />`)
    .replace('</head>', '  <meta name="robots" content="noindex, follow" />\n  </head>')
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)

  const file = lang === 'fa' ? 'dist/fa/404.html' : 'dist/404.html'
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .flatMap((route) =>
    ['en', 'fa'].map((lang) => {
      const loc = localized(route, lang)
      const en = `${ORIGIN}${route.path}`
      const fa = `${ORIGIN}${route.path === '/' ? '/fa' : `/fa${route.path}`}`
      return `  <url>
    <loc>${ORIGIN}${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.path === '/changelog' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route.path === '/' ? '1.0' : '0.7'}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="fa" href="${fa}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />
  </url>`
    }),
  )
  .join('\n')}
</urlset>
`
await writeFile(path.join(DIST, 'sitemap.xml'), sitemap)
await writeFile(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`,
)

await rm('.ssr', { recursive: true, force: true })
console.log(`Prerendered ${routes.length * 2} pages, sitemap.xml and robots.txt.`)
