import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import SEO, { SITE_URL } from '../components/SEO'
import { SectionHeading } from '../components/UI'
import Button from '../components/Button'
import EnquiryForm from '../components/EnquiryForm'
import { clients, websitesContent as C } from '../data/websites'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.3, ease: 'easeOut' },
}

/** A client site shown inside a hairline browser frame. */
function ClientCase({ client }) {
  const { image } = client
  return (
    <motion.article {...fadeUp} className="grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-center">
      <a
        href={client.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block border border-mist bg-white no-underline group"
        aria-label={`Visit ${client.name} (opens in a new tab)`}
      >
        <span className="flex items-center gap-2 px-4 h-9 border-b border-mist" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-mist" />
          <span className="w-2 h-2 rounded-full bg-mist" />
          <span className="w-2 h-2 rounded-full bg-mist" />
          <span className="ml-3 text-small text-graphite">{client.domain}</span>
        </span>
        <img
          src={`${image.base}-1600.jpg`}
          srcSet={`${image.base}-800.jpg 800w, ${image.base}-1600.jpg 1600w`}
          sizes="(min-width: 1024px) 60vw, 100vw"
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          className="block w-full h-auto treat-grayscale"
        />
      </a>
      <div>
        <p className="text-small uppercase tracking-label text-graphite mb-3">Client work</p>
        <h3 className="font-display text-display-sm text-ink m-0">{client.name}</h3>
        <p className="mt-4 mb-0 text-body text-graphite">{client.summary}</p>
        <p className="mt-6 mb-3 text-small uppercase tracking-label text-graphite">What we built</p>
        <ul className="list-none p-0 m-0 flex flex-wrap gap-2">
          {client.built.map((item) => (
            <li key={item} className="border border-ink px-3 py-1.5 text-base text-ink">{item}</li>
          ))}
        </ul>
        <p className="mt-6 mb-0 text-base text-graphite italic">Designed &amp; developed by PraShree Arts</p>
        <a
          href={client.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 min-h-11 text-ink font-medium underline underline-offset-4 decoration-mist hover:decoration-ink"
        >
          Visit {client.domain} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  )
}

export default function Websites() {
  return (
    <>
      <SEO
        title={C.meta.title}
        description={C.meta.description}
        path="/websites"
        image={`${clients[0].image.base}-1600.jpg`}
        keywords={[
          'website design Bengaluru', 'website development for small business', 'website for artists',
          'website for handmade business', 'React website', 'Supabase website', 'PraShree Arts websites',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Website design and development',
          serviceType: 'Website design and development',
          description: C.meta.description,
          url: `${SITE_URL}/websites`,
          provider: { '@id': `${SITE_URL}/#org` },
          areaServed: { '@type': 'Country', name: 'India' },
        }}
      />

      {/* ── Hero ── */}
      <section className="bg-white pt-16 md:pt-24 pb-16 md:pb-20">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading as="h1" align="left" eyebrow={C.hero.eyebrow} title={C.hero.title} className="mb-0" />
          <p className="mt-5 mb-0 text-body text-graphite max-w-2xl">{C.hero.intro}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button href="#enquire">Start a conversation</Button>
            <Button variant="outline" href="#work">See our work</Button>
          </div>
        </div>
      </section>

      {/* ── Client work ── */}
      <section id="work" className="bg-paper border-y border-mist py-16 md:py-24 scroll-mt-20">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {clients.map((client) => (
            <ClientCase key={client.id} client={client} />
          ))}
        </div>
      </section>

      {/* ── The right stack ── */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="stack-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-small uppercase tracking-label text-graphite mb-3">The right stack</p>
            <h2 id="stack-title" className="font-display text-display-sm md:text-display text-ink m-0">
              Built on a foundation that lasts
            </h2>
            <p className="mt-4 mb-0 text-body text-graphite">{C.stackIntro}</p>
          </motion.div>
          <ul className="mt-10 list-none p-0 m-0 grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-mist">
            {C.stack.map((point) => (
              <li key={point.title} className="border-r border-b border-mist p-6 md:p-8">
                <h3 className="font-display text-h3 text-ink m-0">{point.title}</h3>
                <p className="mt-3 mb-0 text-base text-graphite">{point.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 mb-0 text-base text-graphite max-w-2xl">{C.sharedStack}</p>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-ink text-white py-16 md:py-24" aria-labelledby="process-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeUp} id="process-title" className="font-display text-display-sm md:text-display m-0">
            How we work together
          </motion.h2>
          <ol className="mt-10 list-none p-0 m-0 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {C.process.map((s, i) => (
              <li key={s.step} className="border-t border-white/30 pt-5">
                <p className="m-0 text-small uppercase tracking-label text-white/70">Step {i + 1}</p>
                <h3 className="mt-2 mb-0 font-display text-h3">{s.step}</h3>
                <p className="mt-2 mb-0 text-base text-white/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Enquire ── */}
      <section id="enquire" className="bg-white py-16 md:py-24 scroll-mt-20" aria-labelledby="enquire-title">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-12 lg:gap-16">
          <motion.div {...fadeUp} className="md:col-span-5">
            <h2 id="enquire-title" className="font-display text-display-sm md:text-display text-ink m-0">
              {C.enquiry.title}
            </h2>
            <p className="mt-4 mb-0 text-body text-graphite">{C.enquiry.text}</p>
            <ul className="mt-8 list-none p-0 m-0 space-y-2">
              <li>
                <a href="tel:+919353464363" className="inline-flex items-center gap-3 min-h-11 text-charcoal hover:text-ink no-underline">
                  <Phone size={16} aria-hidden="true" /> +91 93534 64363
                </a>
              </li>
              <li>
                <a href="mailto:monica@prashreearts.com?subject=Website%20project" className="inline-flex items-center gap-3 min-h-11 text-charcoal hover:text-ink no-underline">
                  <Mail size={16} aria-hidden="true" /> monica@prashreearts.com
                </a>
              </li>
            </ul>
          </motion.div>
          <div className="md:col-span-7">
            <EnquiryForm kind="contact" subject={C.enquiry.subject} submitLabel="Send enquiry" />
          </div>
        </div>
      </section>
    </>
  )
}
