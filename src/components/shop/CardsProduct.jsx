import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import ShopImage from '../ShopImage'
import { BuyButton, Eyebrow, Faq, PairsWith, Price, WorkshopLine } from './ShopParts'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.3, ease: 'easeOut' },
}

/**
 * One suit. The suit's accent colour appears only as the top rule and the
 * small swatch; the text stays ink, so the block reads as part of the
 * monochrome site and the colour never carries meaning on its own.
 */
function SuitBlock({ suit }) {
  return (
    <li className="bg-white border border-mist border-t-0 flex flex-col">
      <span aria-hidden="true" className="block h-1" style={{ backgroundColor: suit.accent }} />
      <div className="p-5 sm:p-6">
        <p className="m-0 flex items-center gap-2.5 text-small uppercase tracking-label text-graphite">
          <span aria-hidden="true" className="inline-block w-2.5 h-2.5 rounded-full" style={{ backgroundColor: suit.accent }} />
          Suit
        </p>
        <h3 className="mt-2 mb-0 font-display text-h2 text-ink">{suit.name}</h3>
        <p className="mt-1 mb-0 text-body text-graphite">{suit.about}</p>
      </div>
    </li>
  )
}

/** /shop/mandala-affirmation-cards */
export default function CardsProduct({ product }) {
  const { hero, grid } = product.images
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
              <Eyebrow>Printable · A4 PDF + phone images</Eyebrow>
              <h1 id="product-title" className="font-display text-display md:text-display-xl text-ink m-0">
                {product.name}
              </h1>
              <p className="font-script text-h2 md:text-display-sm text-ink mt-2 mb-0">{product.tagline}</p>
              <p className="mt-5 text-body text-graphite max-w-prose">{product.description}</p>
              <div className="mt-6">
                <Price product={product} />
              </div>
              <div className="mt-6 flex flex-col sm:flex-row">
                <BuyButton product={product} placement="hero" />
              </div>
              <p className="mt-3 text-base text-graphite">{product.checkoutNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Three suits ── */}
      <section className="bg-paper border-y border-mist py-16 md:py-20" aria-labelledby="suits-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <Eyebrow>Twelve cards in each</Eyebrow>
            <h2 id="suits-title" className="font-display text-display-sm md:text-display text-ink m-0">Three suits</h2>
          </motion.div>
          <ul className="mt-10 list-none p-0 m-0 grid gap-4 sm:gap-6 md:grid-cols-3">
            {product.suits.map((suit) => <SuitBlock key={suit.name} suit={suit} />)}
          </ul>
        </div>
      </section>

      {/* ── What's included ── */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="included-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <motion.div {...fadeUp}>
            <Eyebrow>What's included</Eyebrow>
            <h2 id="included-title" className="font-display text-display-sm md:text-display text-ink m-0">
              Print, cut, pull a card
            </h2>
            <ul className="mt-8 list-none p-0 m-0 border-t border-mist">
              {product.includes.map((item) => (
                <li key={item} className="py-4 border-b border-mist text-body text-ink">{item}</li>
              ))}
            </ul>
          </motion.div>
          <motion.figure {...fadeUp} className="m-0">
            <ShopImage image={grid} width={grid.width} height={grid.height} />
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
          <div className="mt-4">
            <Price product={product} size="sm" tone="light" />
          </div>
          <BuyButton product={product} placement="price-band" tone="light" className="mt-6" />
          <p className="mt-3 text-base text-white/80">{product.checkoutNote}</p>
        </div>
      </section>

      <Faq product={product} />
      <PairsWith product={product} />
      <WorkshopLine product={product} />
    </article>
  )
}
