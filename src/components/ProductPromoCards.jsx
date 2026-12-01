import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ShopImage from './ShopImage'
import { workshopPromos } from '../data/shop'

/**
 * Small "from the shop" card(s) for the workshop pages, one per enabled
 * product that has a `promo` in src/data/shop.js — stacked on phones, side by
 * side from `sm` up. Deliberately quiet — an outline button, after the
 * workshop listings — so the workshop's own booking button stays the main
 * call to action.
 */
export default function ProductPromoCards({ placement }) {
  const items = workshopPromos()
  if (!items.length) return null

  return (
    <section className="bg-white pb-16 md:pb-20" aria-label="From the shop">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 sm:grid-cols-2">
        {items.map((p) => {
          const to = `/shop/${p.id}`
          const titleId = `promo-${placement}-${p.id}`
          return (
            <article
              key={p.id}
              aria-labelledby={titleId}
              className="border border-mist bg-paper p-5 sm:p-6 grid grid-cols-[72px_1fr] lg:grid-cols-[128px_1fr] content-start gap-x-4 lg:gap-x-6 gap-y-4 items-start"
            >
              <Link to={to} tabIndex={-1} aria-hidden="true" className="block row-span-1 lg:row-span-2">
                <ShopImage
                  image={p.images.thumbnail}
                  width={p.images.thumbnail.width}
                  height={p.images.thumbnail.height}
                  aspect="aspect-square"
                  compact
                />
              </Link>
              <div className="min-w-0 self-center lg:self-start">
                <p className="text-small uppercase tracking-label text-graphite m-0 mb-1.5">From the shop</p>
                <h2 id={titleId} className="font-display text-[1.25rem] lg:text-h2 leading-snug text-ink m-0">
                  {p.promo.title}
                </h2>
              </div>
              <div className="col-span-2 lg:col-span-1 lg:col-start-2">
                <p className="m-0 text-body text-graphite max-w-2xl">{p.promo.body}</p>
                <Link
                  to={to}
                  className="mt-4 inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 text-base font-medium uppercase tracking-label no-underline border border-ink text-ink bg-transparent hover:bg-ink hover:text-white transition-colors"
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
