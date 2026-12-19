import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, ArrowLeft } from 'lucide-react'
import ShopImage from '../ShopImage'
import { BuyButton, PairsWith, Price } from './ShopParts'
import { formatPrice } from '../../lib/format'
import { priceAt, printedCopiesMailto, SHOP_CONTACT_EMAIL } from '../../data/shop'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.3, ease: 'easeOut' },
}

/** /shop/mandala-calendar-2027 — kept for when the calendar is re-enabled. */
export default function CalendarProduct({ product }) {
  const { price, isLaunch } = priceAt(product)
  return (
    <article id={product.id} aria-labelledby={`${product.id}-title`} className="scroll-mt-24">
      {/* ── Hero ── */}
      <section className="bg-white pt-6 pb-16 md:pt-10 md:pb-24">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/shop" className="inline-flex items-center gap-2 min-h-11 text-base text-graphite hover:text-ink no-underline mb-4">
            <ArrowLeft size={16} aria-hidden="true" /> Shop
          </Link>
          <div className="grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-center">
            <motion.div {...fadeUp}>
              <ShopImage image={product.images.hero} priority />
            </motion.div>
            <motion.div {...fadeUp}>
              <p className="text-small uppercase tracking-label text-graphite mb-3">
                {isLaunch ? 'New · launch offer' : 'Digital download'}
              </p>
              <h1 id={`${product.id}-title`} className="font-display text-display md:text-display-xl text-ink m-0">
                {product.name}
              </h1>
              <p className="font-script text-h2 text-ink mt-2 mb-0">by {product.brand}</p>
              <p className="mt-5 text-body text-graphite max-w-prose">{product.tagline}</p>
              <div className="mt-6">
                <Price product={product} />
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <BuyButton product={product} placement="hero" />
              </div>
              <p className="mt-4 text-base text-graphite">
                A4 print-ready PDF.{' '}
                <a href="#printed-copies" className="inline-block py-3 -my-3 text-ink underline underline-offset-4">
                  Prefer printed copies?
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── What's included ── */}
      <section className="bg-paper border-y border-mist py-16 md:py-24">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div {...fadeUp}>
            <p className="text-small uppercase tracking-label text-graphite mb-3">What's included</p>
            <h3 className="font-display text-display-sm md:text-display text-ink m-0">
              A year of mandalas, month by month
            </h3>
            <ul className="mt-8 list-none p-0 m-0 border-t border-mist">
              {product.includes.map((item) => (
                <li key={item} className="py-4 border-b border-mist text-body text-ink">
                  {item}
                </li>
              ))}
              <li className="py-4 border-b border-mist text-body text-ink">
                <span className="font-medium">Bonus:</span> {product.bonus.discount} PraShree Arts workshops
                ({product.bonus.workshops.join(', ')})
              </li>
            </ul>
          </motion.div>
          <motion.div {...fadeUp}>
            <ShopImage image={product.images.inside} />
          </motion.div>
        </div>
      </section>

      {/* ── Five themes ── */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-small uppercase tracking-label text-graphite mb-3">Choose your colourway</p>
            <h3 className="font-display text-display-sm md:text-display text-ink m-0">Five colour themes</h3>
            <p className="mt-4 text-body text-graphite">
              The mandalas stay black ink on every page. Only the frame and lettering change colour.
            </p>
          </motion.div>
          <motion.div {...fadeUp} className="mt-10">
            <ShopImage image={product.images.themes} />
          </motion.div>
          <ol className="mt-8 list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 border-t border-mist">
            {product.themes.map((t, i) => (
              <li key={t} className="py-4 border-b border-mist flex items-baseline gap-3">
                <span className="font-display text-h3 text-ash tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-body text-ink">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Printed copies + workshop bonus ── */}
      <section className="bg-paper border-y border-mist py-16 md:py-24">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 md:gap-16">
          <motion.div {...fadeUp} id="printed-copies" className="scroll-mt-24">
            <p className="text-small uppercase tracking-label text-graphite mb-3">Printed copies</p>
            <h3 className="font-display text-h2 text-ink m-0">Print at home, or ask us to print</h3>
            <p className="mt-4 text-body text-graphite">
              The PDF is A4 and print-ready. For printed copies, email Monica with your
              theme, how many copies you need, and where they should go.
            </p>
            <a
              href={printedCopiesMailto(product)}
              className="mt-6 inline-flex items-center gap-2 min-h-12 text-body text-ink no-underline border-b border-ink pb-0.5 break-all"
            >
              <Mail size={18} aria-hidden="true" className="shrink-0" /> {SHOP_CONTACT_EMAIL}
            </a>
          </motion.div>
          <motion.div {...fadeUp}>
            <p className="text-small uppercase tracking-label text-graphite mb-3">Bonus</p>
            <h3 className="font-display text-h2 text-ink m-0">
              {product.bonus.discount} PraShree Arts workshops
            </h3>
            <p className="mt-4 text-body text-graphite">
              Every calendar comes with {product.bonus.discount} {product.bonus.workshops.slice(0, -1).join(', ')} and{' '}
              {product.bonus.workshops.at(-1)} workshops with Monica.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-x-8 gap-y-3">
              <Link to="/workshops" className="inline-flex items-center gap-2 min-h-12 text-body text-ink no-underline border-b border-ink pb-0.5 self-start">
                Upcoming workshops <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/learn" className="inline-flex items-center gap-2 min-h-12 text-body text-ink no-underline border-b border-ink pb-0.5 self-start">
                Learn with Monica <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="bg-ink text-white py-16 md:py-20">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display text-display-sm md:text-display m-0">{product.name}</p>
          <p className="mt-3 text-body text-white/80">
            {formatPrice(price)}
            {isLaunch && <> until {product.launchEndsLabel}, then {formatPrice(product.price)}</>}
          </p>
          <div className="mt-8">
            <BuyButton product={product} tone="light" placement="footer-band" />
          </div>
        </div>
      </section>

      <PairsWith product={product} />
    </article>
  )
}
