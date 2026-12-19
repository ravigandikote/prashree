import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import ShopImage from '../ShopImage'
import { formatPrice } from '../../lib/format'
import { trackEvent } from '../../lib/analytics'
import { externalLinkProps, pairedProducts, priceAt } from '../../data/shop'

/**
 * Topmate checkout link — always a new tab with noopener noreferrer.
 * `tone="light"` is the paper-on-ink version for dark bands.
 */
export function BuyButton({ product, placement, tone = 'dark', className = '' }) {
  const dark = tone === 'dark'
  return (
    <a
      href={product.buyUrl}
      {...externalLinkProps}
      onClick={() => trackEvent('shop_buy_click', { product: product.id, placement })}
      className={`inline-flex items-center justify-center gap-2 min-h-12 px-4 sm:px-8 py-3 text-base font-medium uppercase tracking-[0.12em] sm:tracking-label no-underline transition-colors duration-200 border ${
        dark
          ? 'bg-ink text-white border-ink hover:bg-charcoal'
          : 'bg-white text-ink border-white hover:bg-paper'
      } ${className}`}
    >
      {product.ctaLabel || 'Buy now'} <ArrowUpRight size={18} aria-hidden="true" />
      <span className="sr-only">(opens Topmate in a new tab)</span>
    </a>
  )
}

/** Price line; during a launch window the regular price is struck through. */
export function Price({ product, size = 'lg', tone = 'dark' }) {
  const { price, compareAt, isLaunch } = priceAt(product)
  const big = size === 'lg' ? 'text-display' : 'text-display-sm'
  return (
    <div>
      <p className="flex items-baseline gap-3 m-0">
        <span className={`font-display ${big} ${tone === 'dark' ? 'text-ink' : 'text-white'}`}>
          {formatPrice(price)}
        </span>
        {compareAt && (
          <s className="text-h3 font-display text-ash" aria-label={`Regular price ${formatPrice(compareAt)}`}>
            {formatPrice(compareAt)}
          </s>
        )}
      </p>
      {isLaunch && product.launchEndsLabel && (
        <p className={`mt-1 text-base ${tone === 'dark' ? 'text-graphite' : 'text-white/80'}`}>
          Launch price until {product.launchEndsLabel}
        </p>
      )}
    </div>
  )
}

export function Eyebrow({ children, className = '' }) {
  return <p className={`text-small uppercase tracking-label text-graphite mb-3 ${className}`}>{children}</p>
}

/** "Good to know" accordion from `product.faq`. */
export function Faq({ product }) {
  if (!product.faq?.length) return null
  return (
    <section className="bg-white py-16 md:py-24" aria-labelledby="faq-title">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow>Questions</Eyebrow>
        <h2 id="faq-title" className="font-display text-display-sm text-ink m-0">Good to know</h2>
        <div className="mt-8 border-t border-mist">
          {product.faq.map((item) => (
            <details key={item.q} className="group border-b border-mist">
              <summary className="flex items-start justify-between gap-6 py-5 min-h-11 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="font-display text-h3 text-ink leading-snug">{item.q}</span>
                <Plus size={18} aria-hidden="true" className="mt-1.5 shrink-0 text-graphite transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="pb-6 pr-10 m-0 text-body text-graphite">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Three small feature blocks (card suits, journal weeks…): `{ label?, name,
 * about, accent }`. The accent colour appears only as the top rule and the
 * dot; the text stays ink, so the blocks read as part of the monochrome site
 * and colour never carries meaning on its own.
 */
export function FeatureBlocks({ items, label = '' }) {
  return (
    <ul className="mt-10 list-none p-0 m-0 grid gap-4 sm:gap-6 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.name} className="bg-white border border-mist border-t-0 flex flex-col">
          <span aria-hidden="true" className="block h-1" style={{ backgroundColor: item.accent }} />
          <div className="p-5 sm:p-6">
            {(item.label ?? label) ? (
              <>
                <p className="m-0 flex items-center gap-2.5 text-small uppercase tracking-label text-graphite">
                  <span aria-hidden="true" className="inline-block w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.accent }} />
                  {item.label ?? label}
                </p>
                <h3 className="mt-2 mb-0 font-display text-h2 text-ink">{item.name}</h3>
              </>
            ) : (
              <h3 className="m-0 flex items-center gap-3 font-display text-h2 text-ink">
                <span aria-hidden="true" className="inline-block w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.accent }} />
                {item.name}
              </h3>
            )}
            <p className="mt-1 mb-0 text-body text-graphite">{item.about}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Cross-sell row from `product.pairsWith` (enabled products only); heading `product.pairsTitle`. */
export function PairsWith({ product }) {
  const items = pairedProducts(product)
  if (!items.length) return null
  return (
    <section className="bg-white border-t border-mist py-16 md:py-20" aria-labelledby="pairs-title">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow>From the shop</Eyebrow>
        <h2 id="pairs-title" className="font-display text-display-sm text-ink m-0">{product.pairsTitle || 'Pairs beautifully with'}</h2>
        {/* four → 2 × 2 on desktop, so no card is left alone on a row */}
        <ul className={`mt-8 list-none p-0 m-0 grid gap-6 sm:grid-cols-2 ${items.length === 4 ? '' : 'lg:grid-cols-3'}`}>
          {items.map((p) => {
            const { price, compareAt } = priceAt(p)
            const to = `/shop/${p.id}`
            return (
              <li key={p.id} className="border border-mist bg-paper grid grid-cols-[96px_1fr] sm:grid-cols-[120px_1fr] gap-4 p-4 items-center">
                <Link to={to} tabIndex={-1} aria-hidden="true" className="block">
                  <ShopImage
                    image={p.images.thumbnail}
                    width={p.images.thumbnail.width}
                    height={p.images.thumbnail.height}
                    aspect="aspect-square"
                    compact
                  />
                </Link>
                <div className="min-w-0">
                  <h3 className="font-display text-[1.25rem] sm:text-h3 leading-snug text-ink m-0">
                    <Link to={to} className="inline-flex items-center min-h-11 py-1 text-ink no-underline hover:underline underline-offset-4">{p.name}</Link>
                  </h3>
                  <p className="m-0 mt-1 flex items-baseline gap-2">
                    <span className="font-display text-h3 text-ink">{formatPrice(price)}</span>
                    {compareAt && <s className="text-base text-ash" aria-label={`Regular price ${formatPrice(compareAt)}`}>{formatPrice(compareAt)}</s>}
                  </p>
                  <Link
                    to={to}
                    aria-label={`View ${p.name}`}
                    className="mt-2 inline-flex items-center gap-2 min-h-11 text-base font-medium uppercase tracking-label text-ink no-underline hover:underline underline-offset-4"
                  >
                    View <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** Closing line linking to the workshops, from `product.workshopLink`. */
export function WorkshopLine({ product }) {
  if (!product.workshopLink) return null
  return (
    <section className="bg-paper border-t border-mist py-12 md:py-16">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Link
          to={product.workshopLink.to}
          className="inline-block max-w-2xl py-2 font-display text-h3 md:text-h2 text-ink no-underline hover:underline underline-offset-4"
        >
          {product.workshopLink.text}
          <ArrowRight size={20} aria-hidden="true" className="inline-block align-middle ml-2" />
        </Link>
      </div>
    </section>
  )
}

/** Price, buy button, checkout note and (optional) disclaimer — hero and ink price band. */
export function BuyBlock({ product, placement, light = false }) {
  return (
    <>
      <div className={light ? 'mt-4' : 'mt-6'}>
        <Price product={product} size={light ? 'sm' : 'lg'} tone={light ? 'light' : 'dark'} />
      </div>
      <div className="mt-6 flex flex-col sm:flex-row">
        <BuyButton product={product} placement={placement} tone={light ? 'light' : 'dark'} />
      </div>
      <p className={`mt-3 mb-0 text-base ${light ? 'text-white/80' : 'text-graphite'}`}>{product.checkoutNote}</p>
      {product.disclaimer && (
        <p className={`mt-2 mb-0 text-base italic ${light ? 'text-white/70' : 'text-graphite'}`}>{product.disclaimer}</p>
      )}
    </>
  )
}

/** The twelve monthly energies: 3 across on phones, 4 on tablets, 6 on desktop. */
export function EnergiesGrid({ energies }) {
  return (
    <ol className="mt-10 list-none p-0 m-0 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 border-t border-l border-mist">
      {energies.map(({ month, energy }) => (
        <li key={month} className="border-r border-b border-mist bg-white px-3 py-4 sm:px-4 sm:py-5 min-h-24 flex flex-col">
          <span className="text-small uppercase tracking-label text-ash">{month}</span>
          <span className="mt-1 font-display text-[1.25rem] sm:text-h3 leading-tight text-ink">{energy}</span>
        </li>
      ))}
    </ol>
  )
}
