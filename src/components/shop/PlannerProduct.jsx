import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import ShopImage from '../ShopImage'
import { BuyBlock, EnergiesGrid, Eyebrow, Faq, FeatureBlocks, PairsWith, WorkshopLine } from './ShopParts'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.3, ease: 'easeOut' },
}

/** /shop/2027-abundance-planner */
export default function PlannerProduct({ product }) {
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
              <Eyebrow>Planner · A4 PDF · print or GoodNotes</Eyebrow>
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

      {/* ── Plan · save & grow · reflect ── */}
      <section className="bg-paper border-y border-mist py-16 md:py-20" aria-labelledby="features-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <Eyebrow>Plan · save · grow · give</Eyebrow>
            <h2 id="features-title" className="font-display text-display-sm md:text-display text-ink m-0">Your whole year, in one place</h2>
          </motion.div>
          <FeatureBlocks items={product.features} />
        </div>
      </section>

      {/* ── 12 energies ── */}
      <section className="bg-white py-16 md:py-20" aria-labelledby="energies-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <Eyebrow>One mandala a month</Eyebrow>
            <h2 id="energies-title" className="font-display text-display-sm md:text-display text-ink m-0">12 monthly energies</h2>
            <p className="mt-4 mb-0 text-body text-graphite">
              Each month opens with a hand-drawn mandala and its own energy.
            </p>
          </motion.div>
          <EnergiesGrid energies={product.energies} />
        </div>
      </section>

      {/* ── Inside the planner ── */}
      <section className="bg-paper border-y border-mist py-16 md:py-24" aria-labelledby="inside-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16 items-center">
          <motion.div {...fadeUp}>
            <Eyebrow>Format</Eyebrow>
            <h2 id="inside-title" className="font-display text-display-sm md:text-display text-ink m-0">
              Inside the planner
            </h2>
            <ul className="mt-8 list-none p-0 m-0 border-t border-mist">
              {product.includes.map((item) => (
                <li key={item} className="py-3.5 border-b border-mist text-body text-ink">{item}</li>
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
