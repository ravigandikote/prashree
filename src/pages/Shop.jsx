import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO, { SITE_URL } from '../components/SEO'
import ShopImage from '../components/ShopImage'
import { formatPrice } from '../lib/format'
import { enabledProducts, priceAt } from '../data/shop'

/** One product card: thumbnail, name, tagline, price, View → product page. */
function ProductTile({ product, priority = false }) {
  const { price, compareAt } = priceAt(product)
  const to = `/shop/${product.id}`
  return (
    <li className="group flex flex-col border border-mist bg-white">
      <Link to={to} tabIndex={-1} aria-hidden="true" className="block">
        <ShopImage
          image={product.images.thumbnail}
          width={product.images.thumbnail.width}
          height={product.images.thumbnail.height}
          aspect="aspect-square"
          priority={priority}
          className="border-0 border-b"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="font-display text-h2 text-ink m-0">
          <Link to={to} className="inline-block py-1 text-ink no-underline hover:underline underline-offset-4">{product.name}</Link>
        </h2>
        <p className="mt-2 text-body text-graphite">{product.tagline}</p>
        <div className="mt-auto pt-5 flex items-center justify-between gap-4">
          <p className="m-0 flex items-baseline gap-2">
            <span className="font-display text-display-sm text-ink">{formatPrice(price)}</span>
            {compareAt && <s className="font-display text-h3 text-ash">{formatPrice(compareAt)}</s>}
          </p>
          <Link
            to={to}
            aria-label={`View ${product.name}`}
            className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-base font-medium uppercase tracking-label no-underline border border-ink bg-ink text-white hover:bg-charcoal transition-colors"
          >
            View <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </li>
  )
}

/** /shop — grid of every enabled product in src/data/shop.js. */
export default function Shop() {
  const listed = enabledProducts()

  return (
    <>
      <SEO
        title="Shop — Mandala Wallpapers & Digital Downloads"
        description="Hand-drawn mandala downloads by Monica Prakash of PraShree Arts, Bengaluru: phone and desktop wallpapers and more, with instant download via Topmate."
        path="/shop"
        image={listed[0]?.images.hero.src}
        keywords={listed.flatMap((p) => p.seo?.keywords ?? [])}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: listed.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${SITE_URL}/shop/${p.id}`,
            name: p.name,
          })),
        }}
      />

      <header className="bg-white pt-12 pb-10 md:pt-20 md:pb-14">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-small uppercase tracking-label text-graphite mb-3">Shop</p>
          <h1 className="font-display text-display md:text-display-xl text-ink m-0">Digital editions</h1>
          <p className="mt-4 text-body text-graphite max-w-2xl">
            Hand-drawn mandalas from Monica's studio, as downloads. Secure checkout and
            delivery through Topmate.
          </p>
        </div>
      </header>

      <section className="bg-white pb-20 md:pb-28" aria-label="Products">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          {listed.length ? (
            <ul className="list-none p-0 m-0 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {listed.map((p, i) => <ProductTile key={p.id} product={p} priority={i === 0} />)}
            </ul>
          ) : (
            <p className="text-body text-graphite">New editions are on their way.</p>
          )}
        </div>
      </section>
    </>
  )
}
