import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import ShopImage from '../ShopImage'
import { BuyButton, Eyebrow, Faq, FeatureBlocks, PairsWith, Price, WorkshopLine } from './ShopParts'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.3, ease: 'easeOut' },
}

/** Price, buy button, checkout note and disclaimer — used in the hero and the ink band. */
function BuyBlock({ product, placement, light = false }) {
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

/** /shop/21-day-money-manifestation-journal */
export default function JournalProduct({ product }) {
  const { hero, inside } = product.images
  return (
    <article aria-labelledby="product-title">
      {/* ── Hero ── */}
      <section className="bg-white pt-6 pb-16 md:pt-10 md:pb-24">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/shop" className="inline-flex items-center gap-2 min-h-11 text-base text-graphite hover:text-ink no-underline mb-4">
            <ArrowLeft size={16} aria-hidden="true" /> Shop
          </Link>
          <div className="grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-center">
            <ShopImage image={hero} width={hero.width} height={hero.height} priority />
            <div>
              <Eyebrow>Guided journal · A4 PDF · print or GoodNotes</Eyebrow>
              <h1 id="product-title" className="font-display text-display md:text-display-xl text-ink m-0">
                {product.name}
              </h1>
              <p className="font-script text-h2 md:text-display-sm text-ink mt-2 mb-0">{product.tagline}</p>
              <p className="mt-5 mb-0 text-body text-graphite max-w-prose">{product.description}</p>
              <BuyBlock product={product} placement="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Three weeks ── */}
      <section className="bg-paper border-y border-mist py-16 md:py-20" aria-labelledby="weeks-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <Eyebrow>Awareness · alignment · expansion</Eyebrow>
            <h2 id="weeks-title" className="font-display text-display-sm md:text-display text-ink m-0">Your 21-day journey</h2>
          </motion.div>
          <FeatureBlocks items={product.weeks} />
        </div>
      </section>

      {/* ── Every day ── */}
      <section className="bg-white py-16 md:py-20" aria-labelledby="daily-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <Eyebrow>Each daily page</Eyebrow>
            <h2 id="daily-title" className="font-display text-display-sm md:text-display text-ink m-0">
              Every day, in 10–15 minutes
            </h2>
          </motion.div>
          <ul className="mt-8 list-none p-0 m-0 flex flex-wrap gap-3">
            {product.daily.map((item) => (
              <li key={item} className="border border-ink px-4 py-2.5 text-base text-ink bg-white">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Also inside ── */}
      <section className="bg-paper border-y border-mist py-16 md:py-24" aria-labelledby="inside-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <motion.div {...fadeUp}>
            <Eyebrow>Also inside</Eyebrow>
            <h2 id="inside-title" className="font-display text-display-sm md:text-display text-ink m-0">
              Pages to begin, track and finish
            </h2>
            <ul className="mt-8 list-none p-0 m-0 border-t border-mist">
              {product.alsoInside.map((item) => (
                <li key={item} className="py-3.5 border-b border-mist text-body text-ink">{item}</li>
              ))}
            </ul>
            <ul className="mt-8 list-none p-0 m-0 grid gap-2">
              {product.includes.map((item) => (
                <li key={item} className="text-body text-graphite">{item}</li>
              ))}
            </ul>
          </motion.div>
          <motion.figure {...fadeUp} className="m-0">
            <ShopImage image={inside} width={inside.width} height={inside.height} />
            {product.caption && (
              <figcaption className="mt-3 text-small uppercase tracking-label text-graphite text-center">
                {product.caption}
              </figcaption>
            )}
          </motion.figure>
        </div>
      </section>

      {/* ── Price block ── */}
      <section className="bg-ink text-white py-16 md:py-20" aria-label="Buy">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <p className="font-display text-display-sm md:text-display m-0">{product.name}</p>
          <BuyBlock product={product} placement="price-band" light />
        </div>
      </section>

      <Faq product={product} />
      <PairsWith product={product} />
      <WorkshopLine product={product} />
    </article>
  )
}
