import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Plus, PlayCircle } from 'lucide-react'
import ShopImage from '../ShopImage'
import { BuyButton, Price } from './ShopParts'
import { externalLinkProps } from '../../data/shop'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.3, ease: 'easeOut' },
}

/**
 * Art-directed hero: the tall lock-screen mock-up on phones, the wide
 * five-phone cover from md up. If the tall file is missing the <source> is
 * dropped and the wide cover is used everywhere. Shown as supplied — no
 * grayscale (the themes are the point).
 */
function HeroPicture({ product }) {
  const { hero, heroMobile } = product.images
  const [useMobile, setUseMobile] = useState(Boolean(heroMobile))
  return (
    <picture className="block">
      {useMobile && (
        <source media="(max-width: 767px)" srcSet={heroMobile.src} width={heroMobile.width} height={heroMobile.height} />
      )}
      <img
        src={hero.src}
        alt={hero.alt}
        width={hero.width}
        height={hero.height}
        fetchPriority="high"
        onError={(e) => {
          // the tall source failed → retry with the wide cover
          if (useMobile && e.currentTarget.currentSrc.includes(heroMobile.src)) setUseMobile(false)
        }}
        className={`w-full h-auto border border-mist bg-paper ${useMobile ? 'max-md:max-w-xs max-md:mx-auto' : ''}`}
      />
    </picture>
  )
}

function Eyebrow({ children, className = '' }) {
  return <p className={`text-small uppercase tracking-label text-graphite mb-3 ${className}`}>{children}</p>
}

/** /shop/abundance-wallpapers-2027 */
export default function WallpapersProduct({ product }) {
  return (
    <article aria-labelledby="product-title">
      {/* ── Hero ── */}
      <section className="bg-white pt-6 pb-16 md:pt-10 md:pb-24">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/shop" className="inline-flex items-center gap-2 min-h-11 text-base text-graphite hover:text-ink no-underline mb-4">
            <ArrowLeft size={16} aria-hidden="true" /> Shop
          </Link>
          <div className="grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-center">
            <HeroPicture product={product} />
            <div>
              <Eyebrow>Digital download · phone &amp; desktop</Eyebrow>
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

      {/* ── 12 energies ── */}
      <section className="bg-paper border-y border-mist py-16 md:py-20" aria-labelledby="energies-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <Eyebrow>One mandala a month</Eyebrow>
            <h2 id="energies-title" className="font-display text-display-sm md:text-display text-ink m-0">12 energies</h2>
            <p className="mt-4 text-body text-graphite">
              Each month carries its own energy and affirmation, so your screen changes with the year.
            </p>
          </motion.div>
          <ol className="mt-10 list-none p-0 m-0 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 border-t border-l border-mist">
            {product.energies.map(({ month, energy }) => (
              <li key={month} className="border-r border-b border-mist bg-white px-3 py-4 sm:px-4 sm:py-5 min-h-24 flex flex-col">
                <span className="text-small uppercase tracking-label text-ash">{month}</span>
                <span className="mt-1 font-display text-[1.25rem] sm:text-h3 leading-tight text-ink">{energy}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── What's included ── */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="included-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <motion.div {...fadeUp}>
            <Eyebrow>What's included</Eyebrow>
            <h2 id="included-title" className="font-display text-display-sm md:text-display text-ink m-0">
              120 wallpapers, one download
            </h2>
            <ul className="mt-8 list-none p-0 m-0 border-t border-mist">
              {product.includes.map((item) => (
                <li key={item} className="py-4 border-b border-mist text-body text-ink">{item}</li>
              ))}
            </ul>
          </motion.div>
          <motion.figure {...fadeUp} className="m-0">
            <ShopImage image={product.images.desktop} width={product.images.desktop.width} height={product.images.desktop.height} />
            <figcaption className="mt-3 font-script text-h2 text-ink text-center">For your desktop too</figcaption>
          </motion.figure>
        </div>
      </section>

      {/* ── Reel (once posted) ── */}
      {product.reelUrl && (
        <section className="bg-white pb-16 md:pb-20">
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
            <a
              href={product.reelUrl}
              {...externalLinkProps}
              className="inline-flex items-center gap-2 min-h-11 text-body text-ink no-underline border-b border-ink"
            >
              <PlayCircle size={18} aria-hidden="true" /> Watch the reel on Instagram
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </section>
      )}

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

      {/* ── FAQ ── */}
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

      {/* ── Workshop line ── */}
      {product.workshopLink && (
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
      )}
    </article>
  )
}
