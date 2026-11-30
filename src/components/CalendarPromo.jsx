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
                onClick={() => trackEvent('shop_buy_click', { product: cal.slug, placement })}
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

/**
 * Compact cross-link for the workshop pages: thumbnail + the 10% workshop
 * bonus + links to /shop and Topmate. Wrapped in its own white section.
 */
export function CalendarBonusCard({ placement }) {
  const { price, compareAt, isLaunch } = priceAt(cal)
  const [last, ...rest] = [...cal.bonus.workshops].reverse()
  const workshopList = `${rest.reverse().join(', ')} and ${last}`

  return (
    <section className="bg-white pb-16 md:pb-20" aria-labelledby={`calendar-bonus-${placement}`}>
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-mist bg-paper p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-5 sm:gap-8 items-start">
          <Link to="/shop" tabIndex={-1} aria-hidden="true" className="block w-28 sm:w-auto">
            <ShopImage image={cal.images.thumbnail} width={600} height={600} aspect="aspect-square" compact />
          </Link>
          <div className="min-w-0">
            <p className="text-small uppercase tracking-label text-graphite m-0 mb-2">From the shop</p>
            <h2 id={`calendar-bonus-${placement}`} className="font-display text-h3 sm:text-h2 text-ink m-0">
              {cal.name}: {cal.bonus.discount} these workshops
            </h2>
            <p className="mt-3 text-body text-graphite max-w-2xl">
              The calendar comes with {cal.bonus.discount} {workshopList} workshops.
              Twelve hand-drawn ink mandalas, an A4 print-ready PDF —{' '}
              <span className="text-ink whitespace-nowrap">
                {formatPrice(price)}
                {compareAt && <s className="ml-1.5 text-ash">{formatPrice(compareAt)}</s>}
              </span>
              {isLaunch && <> until 31 Dec</>}.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-1">
              <Link to="/shop" className="inline-flex items-center gap-2 min-h-11 text-body text-ink no-underline border-b border-ink self-center">
                See the calendar <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={cal.buyUrl}
                {...externalLinkProps}
                onClick={() => trackEvent('shop_buy_click', { product: cal.slug, placement })}
                className="inline-flex items-center gap-2 min-h-11 text-body text-ink no-underline border-b border-ink self-center"
              >
                Buy now <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">(opens Topmate in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
