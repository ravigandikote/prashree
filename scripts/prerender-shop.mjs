/**
 * Post-build: writes dist/shop.html and dist/shop/<id>.html for every
 * ENABLED product in src/data/shop.js — the built SPA shell with the page's
 * text inside #root and the right <title>/description/canonical/Open Graph
 * tags, so WhatsApp/Instagram/Facebook link previews (which don't run JS)
 * show the product's cover. React replaces the static markup on mount.
 *
 * vercel.json must rewrite each of these URLs to its .html file. The build
 * fails if a rewrite is missing, so re-enabling a product (or adding one)
 * can't silently ship without its preview.
 *   npm run build   (runs this automatically)
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { enabledProducts, priceAt } from '../src/data/shop.js'

const SITE = 'https://www.prashreearts.com'
const SUFFIX = ' | PraShree Arts' // matches SEO.jsx

if (!existsSync('dist/index.html')) {
  console.error('dist/index.html not found — run vite build first')
  process.exit(1)
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`
const shell = readFileSync('dist/index.html', 'utf8')
if (!shell.includes('<div id="root"></div>')) { console.error('no empty #root in dist/index.html'); process.exit(1) }

function page({ path, title, description, image, type = 'website', body }) {
  let html = shell
  const swaps = [
    [/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`],
    [/(<meta name="description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`],
    [/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`],
    [/(<meta property="og:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`],
    [/(<meta property="og:type" content=")[^"]*(")/, `$1${type}$2`],
    [/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}${path}$2`],
    [/(<meta property="og:image" content=")[^"]*(")/, `$1${SITE}${image}$2`],
  ]
  for (const [re, rep] of swaps) {
    if (!re.test(html)) { console.error(`prerender-shop: tag not found for ${path}: ${re}`); process.exit(1) }
    html = html.replace(re, rep)
  }
  const extra = [
    `<link rel="canonical" href="${SITE}${path}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${SITE}${image}" />`,
  ].join('\n  ')
  html = html.replace('</head>', `  ${extra}\n</head>`)
  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

const listed = enabledProducts()
const outputs = []

// /shop
outputs.push({
  path: '/shop',
  file: 'dist/shop.html',
  html: page({
    path: '/shop',
    title: `Shop — Mandala Wallpapers & Digital Downloads${SUFFIX}`,
    description: 'Hand-drawn mandala downloads by Monica Prakash of PraShree Arts, Bengaluru: phone and desktop wallpapers and more, with instant download via Topmate.',
    image: listed[0]?.images.hero.src ?? '/images/og-image.jpg',
    body: `<main><p>Shop</p><h1>Digital editions</h1><ul>${listed.map((p) =>
      `<li><a href="/shop/${p.id}">${esc(p.name)}</a> — ${esc(p.tagline)} ${inr(priceAt(p).price)}</li>`).join('')}</ul></main>`,
  }),
})

// /shop/<id>
mkdirSync('dist/shop', { recursive: true })
for (const p of listed) {
  const path = `/shop/${p.id}`
  outputs.push({
    path,
    file: `dist${path}.html`,
    html: page({
      path,
      title: `${p.seo.title}${SUFFIX}`,
      description: p.seo.description,
      image: p.images.hero.src,
      type: 'product',
      body: `<main>
<p><a href="/shop">Shop</a></p>
<h1>${esc(p.name)}</h1>
<p>${esc(p.tagline)}</p>
<p>${esc(p.description)}</p>
<p>${inr(priceAt(p).price)}${priceAt(p).compareAt ? ` (regular ${inr(priceAt(p).compareAt)})` : ''} — <a href="${esc(p.buyUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.ctaLabel || 'Buy now')}</a></p>
<h2>What's included</h2>
<ul>${p.includes.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
${p.disclaimer ? `<p>${esc(p.disclaimer)}</p>` : ''}
${p.features ? `<h2>What's inside</h2><ul>${p.features.map((x) => `<li>${esc(x.name)}: ${esc(x.about)}</li>`).join('')}</ul>` : ''}
${p.weeks ? `<h2>Your 21-day journey</h2><ul>${p.weeks.map((x) => `<li>${esc(x.label)} · ${esc(x.name)}: ${esc(x.about)}</li>`).join('')}</ul>` : ''}
${p.daily ? `<h2>Every day, in 10–15 minutes</h2><ul>${p.daily.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
${p.alsoInside ? `<h2>Also inside</h2><ul>${p.alsoInside.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
${p.suits ? `<h2>Three suits</h2><ul>${p.suits.map((x) => `<li>${esc(x.name)}: ${esc(x.about)}</li>`).join('')}</ul>` : ''}
${p.energies ? `<h2>12 energies</h2><ul>${p.energies.map((e) => `<li>${esc(e.month)} · ${esc(e.energy)}</li>`).join('')}</ul>` : ''}
${p.faq ? `<h2>Good to know</h2>${p.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : ''}
</main>`,
    }),
  })
}

// every prerendered URL needs its vercel.json rewrite
const rewrites = JSON.parse(readFileSync('vercel.json', 'utf8')).rewrites ?? []
const missing = outputs.filter(({ path }) =>
  !rewrites.some((r) => r.source === path && r.destination === `${path}.html`))
if (missing.length) {
  console.error('prerender-shop: add these rewrites to vercel.json (above the catch-all):')
  for (const { path } of missing) console.error(`  { "source": "${path}", "destination": "${path}.html" }`)
  process.exit(1)
}

for (const { file, html } of outputs) writeFileSync(file, html)
console.log(`prerender-shop: wrote ${outputs.map((o) => o.file).join(', ')}`)
