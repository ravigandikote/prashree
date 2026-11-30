import { ArrowUpRight } from 'lucide-react'
import { formatPrice } from '../../lib/format'
import { trackEvent } from '../../lib/analytics'
import { externalLinkProps, priceAt } from '../../data/shop'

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
      className={`inline-flex items-center justify-center gap-2 min-h-12 px-8 py-3 text-base font-medium uppercase tracking-label no-underline transition-colors duration-200 border ${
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
