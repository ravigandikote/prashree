import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ShopImage from './ShopImage'
import { workshopPromos } from '../data/shop'

/**
 * Small "from the shop" card(s) for the workshop pages: up to three enabled
 * products with a `promo` in src/data/shop.js, in shop order. Stacked (wide
 * cards with the thumbnail beside the text) below `lg`; side by side
 * (compact cards) from `lg` up. Deliberately quiet — an outline button, after the
 * workshop listings — so the workshop's own booking button stays the main
 * call to action.
 */
export default function ProductPromoCards({ placement }) {
  const items = workshopPromos()
  if (!items.length) return null
  const cols = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3' }[items.length] ?? ''

  return (
    <section className="bg-white pb-16 md:pb-20" aria-label="From the shop">
      <div className={`max-w-content mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 ${cols}`}>
        {items.map((p) => {
          const to = `/shop/${p.id}`
          const titleId = `promo-${placement}-${p.id}`
          return (
            <article
              key={p.id}
              aria-labelledby={titleId}
              className="border border-mist bg-paper p-5 sm:p-6 grid grid-cols-[72px_1fr] sm:grid-cols-[128px_1fr] lg:grid-cols-[72px_1fr] content-start gap-x-4 sm:gap-x-6 lg:gap-x-4 gap-y-4 items-start"
            >
              <Link to={to} tabIndex={-1} aria-hidden="true" className="block row-span-1 sm:row-span-2 lg:row-span-1">
                <ShopImage
                  image={p.images.thumbnail}
                  width={p.images.thumbnail.width}
                  height={p.images.thumbnail.height}
                  aspect="aspect-square"
                  compact
                />
              </Link>
              <div className="min-w-0 self-center sm:self-start lg:self-center">
                <p className="text-small uppercase tracking-label text-graphite m-0 mb-1.5">From the shop</p>
                <h2 id={titleId} className="font-display text-[1.25rem] sm:text-h2 lg:text-[1.25rem] leading-snug text-ink m-0">
                  {p.promo.title}
                </h2>
              </div>
              <div className="col-span-2 sm:col-span-1 sm:col-start-2 lg:col-span-2 lg:col-start-1">
                <p className="m-0 text-body text-graphite max-w-2xl">{p.promo.body}</p>
                <Link
                  to={to}
                  className="mt-4 inline-flex items-center justify-center gap-2 min-h-11 px-6 lg:px-4 xl:px-6 py-2.5 text-base font-medium uppercase tracking-label no-underline border border-ink text-ink bg-transparent hover:bg-ink hover:text-white transition-colors"
                >
                  {p.promo.cta} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
