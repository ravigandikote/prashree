import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ShopImage from './ShopImage'
import { mandalaCalendar2027 as cal, priceAt, externalLinkProps } from '../data/shop'
import { formatPrice } from '../lib/format'
import { trackEvent } from '../lib/analytics'

/**
 * Mandala Calendar 2027 band on Home. The square thumbnail is shown as
 * supplied (no grayscale). `placement` tags the analytics click event.
 */
export default function CalendarPromo({ placement = 'home' }) {
  const { price, compareAt, isLaunch } = priceAt(cal)
  if (!cal.enabled) return null // calendar on hold — see src/data/shop.js

  return (
    <section className="bg-paper border-b border-mist py-16 md:py-24" aria-labelledby="calendar-promo-title">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-[2fr_3fr] gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <Link to="/shop" className="block max-w-sm mx-auto md:max-w-none" tabIndex={-1} aria-hidden="true">
              <ShopImage image={cal.images.thumbnail} width={600} height={600} aspect="aspect-square" />
            </Link>
          </motion.div>
          <div>
            <p className="text-small uppercase tracking-label text-graphite mb-3">New in the shop</p>
            <h2 id="calendar-promo-title" className="font-display text-display-sm md:text-display text-ink m-0">
              {cal.name}
            </h2>
            <p className="font-script text-h2 text-ink mt-1 mb-0">by {cal.brand}</p>
            <p className="mt-5 text-body text-graphite max-w-xl">
              {cal.tagline} A theme and an abundance quote for every month, five colour
              themes, as an A4 print-ready PDF.
            </p>
            <p className="mt-6 flex items-baseline gap-3 m-0">
              <span className="font-display text-display-sm text-ink">{formatPrice(price)}</span>
              {compareAt && (
                <s className="font-display text-h3 text-ash" aria-label={`Regular price ${formatPrice(compareAt)}`}>
                  {formatPrice(compareAt)}
                </s>
              )}
            </p>
            {isLaunch && (
              <p className="mt-1 text-base text-graphite">Launch price until {cal.launchEndsLabel}</p>
            )}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-8 py-3 text-base font-medium uppercase tracking-label no-underline border border-ink bg-ink text-white hover:bg-charcoal transition-colors"
              >
                See the calendar <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={cal.buyUrl}
                {...externalLinkProps}
                onClick={() => trackEvent('shop_buy_click', { product: cal.id, placement })}
                className="inline-flex items-center justify-center gap-2 min-h-12 px-8 py-3 text-base font-medium uppercase tracking-label no-underline border border-ink text-ink bg-transparent hover:bg-ink hover:text-white transition-colors"
              >
                Buy now <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only">(opens Topmate in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
