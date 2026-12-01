import { describe, it, expect } from 'vitest'
import {
  TOPMATE_WALLPAPERS_URL, TOPMATE_CALENDAR_URL, TOPMATE_CARDS_URL, products,
  abundanceWallpapers2027 as wp, mandalaCalendar2027 as cal, mandalaAffirmationCards as cards,
  enabledProducts, getProduct, isLaunchPrice, priceAt, printedCopiesMailto, pairedProducts,
  activeAnnouncements, workshopPromos,
} from './shop'

describe('product config', () => {
  it('every product carries the shared fields', () => {
    for (const p of products) {
      for (const key of ['id', 'name', 'tagline', 'description', 'price', 'buyUrl', 'images', 'sortOrder']) {
        expect(p[key], `${p.id}.${key}`).toBeTruthy()
      }
      expect(typeof p.enabled).toBe('boolean')
      expect(p.includes.length).toBeGreaterThan(0)
      expect(p.images.thumbnail.src).toMatch(/^\/images\//)
      for (const img of Object.values(p.images)) expect(img.alt, `${p.id} alt`).toBeTruthy()
    }
  })

  it('ids are unique and URL-safe', () => {
    const ids = products.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
  })

  it('is sorted by sortOrder', () => {
    const orders = products.map((p) => p.sortOrder)
    expect(orders).toEqual([...orders].sort((a, b) => a - b))
  })

  it('each product buys through its own Topmate constant', () => {
    expect(wp.buyUrl).toBe(TOPMATE_WALLPAPERS_URL)
    expect(cal.buyUrl).toBe(TOPMATE_CALENDAR_URL)
    expect(cards.buyUrl).toBe(TOPMATE_CARDS_URL)
    for (const p of products) expect(p.buyUrl).toMatch(/^https:\/\/topmate\.io\//)
    expect(TOPMATE_WALLPAPERS_URL).not.toBe(TOPMATE_CALENDAR_URL)
  })
})

describe('enabled flag', () => {
  it('wallpapers and cards are on, the calendar is on hold', () => {
    expect(wp.enabled).toBe(true)
    expect(cards.enabled).toBe(true)
    expect(cal.enabled).toBe(false)
  })

  it('enabledProducts and getProduct ignore disabled products', () => {
    expect(enabledProducts().map((p) => p.id)).toEqual(['abundance-wallpapers-2027', 'mandala-affirmation-cards'])
    expect(getProduct('abundance-wallpapers-2027')).toBe(wp)
    expect(getProduct('mandala-calendar-2027')).toBeNull()
    expect(getProduct('nope')).toBeNull()
  })

  it('re-enabling the calendar brings it back in sort order', () => {
    const list = [wp, { ...cal, enabled: true }]
    expect(enabledProducts(list).map((p) => p.id)).toEqual(['abundance-wallpapers-2027', 'mandala-calendar-2027'])
    expect(getProduct('mandala-calendar-2027', list)?.name).toBe('Mandala Calendar 2027')
  })
})

describe('Abundance Wallpapers 2027', () => {
  it('is ₹99 flat — no slashed price, no launch', () => {
    expect(priceAt(wp, '2026-12-01T10:00:00+05:30')).toEqual({ price: 99, compareAt: null, isLaunch: false })
    expect(isLaunchPrice(wp)).toBe(false)
  })

  it('has twelve energies, Jan to Dec', () => {
    expect(wp.energies).toHaveLength(12)
    expect(wp.energies[0]).toEqual({ month: 'Jan', energy: 'New Beginnings' })
    expect(wp.energies[11]).toEqual({ month: 'Dec', energy: 'Fulfilment' })
  })

  it('has the three FAQs', () => {
    expect(wp.faq.map((f) => f.q)).toEqual([
      'How do I set it as my wallpaper?', 'Will it fit my phone?', 'Can I share the files?',
    ])
  })
})

describe('Mandala Affirmation Cards', () => {
  it('is listed right after the wallpapers', () => {
    const ids = products.map((p) => p.id)
    expect(ids.indexOf(cards.id)).toBe(ids.indexOf(wp.id) + 1)
  })

  it('shows ₹149 with ₹299 struck through, with no launch wording', () => {
    expect(priceAt(cards)).toEqual({ price: 149, compareAt: 299, isLaunch: false })
    expect(cards.ctaLabel).toBe('Get the Cards – ₹149')
  })

  it('a salePrice that is not lower than the price is ignored', () => {
    expect(priceAt({ price: 299, salePrice: 299 })).toEqual({ price: 299, compareAt: null, isLaunch: false })
  })

  it('has the three suits with their accents and the brief copy', () => {
    expect(cards.suits.map((s) => s.name)).toEqual(['Abundance', 'Wellbeing', 'Peace & Love'])
    expect(cards.suits.map((s) => s.accent)).toEqual(['#b58c3d', '#1f5a46', '#5a2a56'])
    expect(cards.tagline).toBe('Pull a card. Set your day. ✨')
    expect(cards.includes).toHaveLength(5)
    expect(cards.faq.map((f) => f.q)).toEqual(['How do I print them?', 'Do I need a special printer?', 'Can I share or resell them?'])
  })

  it('cross-sells both ways, and never to a disabled product', () => {
    expect(pairedProducts(cards).map((p) => p.id)).toEqual([wp.id])
    expect(pairedProducts(wp).map((p) => p.id)).toEqual([cards.id])
    expect(pairedProducts({ pairsWith: [cal.id, wp.id] }).map((p) => p.id)).toEqual([wp.id])
    expect(pairedProducts({})).toEqual([])
  })

  it('SEO title matches the brief once SEO.jsx adds the suffix', () => {
    expect(`${cards.seo.title} | PraShree Arts`).toBe('Mandala Affirmation Cards – 36 Printable Cards | PraShree Arts')
    expect(cards.images.hero.src).toBe('/images/affirmation-cards/Cards_Topmate_cover_1.png')
  })
})

describe('Mandala Calendar 2027 pricing (kept for re-enabling)', () => {
  it('shows ₹199 with ₹299 struck through during launch', () => {
    expect(priceAt(cal, '2026-12-01T10:00:00+05:30')).toEqual({ price: 199, compareAt: 299, isLaunch: true })
  })

  it('launch price holds through 31 Dec 23:59:59 IST', () => {
    expect(isLaunchPrice(cal, '2026-12-31T23:59:59+05:30')).toBe(true)
    expect(isLaunchPrice(cal, '2026-12-31T18:29:59Z')).toBe(true)
  })

  it('switches to ₹299 at midnight IST on 1 Jan 2027', () => {
    expect(priceAt(cal, '2027-01-01T00:00:00+05:30')).toEqual({ price: 299, compareAt: null, isLaunch: false })
  })

  it('lists exactly the five colour themes', () => {
    expect(cal.themes).toEqual([
      'Classic Cream & Gold', 'Royal Plum & Gold', 'Emerald & Gold',
      'Midnight Navy & Gold', 'Blush & Maroon',
    ])
  })

  it('printed-copies link is an encoded mailto to Monica', () => {
    const href = printedCopiesMailto(cal)
    expect(href.startsWith('mailto:monica@prashreearts.com?subject=')).toBe(true)
    expect(href).not.toContain(' ')
  })
})

describe('SEO copy', () => {
  it('every product has a title and a description that fits a search snippet', () => {
    for (const p of products) {
      expect(p.seo.title, p.id).toBeTruthy()
      expect(p.seo.description.length, p.id).toBeLessThanOrEqual(160)
    }
  })

  it('wallpapers title matches the brief once SEO.jsx adds the suffix', () => {
    expect(`${wp.seo.title} | PraShree Arts`).toBe(
      'Abundance Wallpapers 2027 – Mandala Phone & Desktop Wallpapers | PraShree Arts',
    )
  })
})

describe('announcement bar + workshop promos', () => {
  it('rotates the cards then the wallpapers, with the brief copy', () => {
    expect(activeAnnouncements('2026-12-01T10:00:00+05:30').map((p) => p.id))
      .toEqual(['mandala-affirmation-cards', 'abundance-wallpapers-2027'])
    const line = (p) => `${p.announce.lead} ${p.announce.text} → ${p.announce.cta}`
    expect(line(cards)).toBe('✨ New: Mandala Affirmation Cards, 36 printable cards for ₹149 → Get them')
    expect(line(wp)).toBe('📱 Abundance Wallpapers 2027, 120 mandala wallpapers for ₹99 → Get them')
  })

  it('skips disabled products and is empty when the bar is off', () => {
    expect(activeAnnouncements(new Date(), { enabled: false, productIds: [wp.id] })).toEqual([])
    expect(activeAnnouncements(new Date(), { enabled: true, productIds: [cal.id, wp.id] }).map((p) => p.id)).toEqual([wp.id])
    expect(activeAnnouncements(new Date(), { enabled: true })).toEqual([])
  })

  it('a re-enabled calendar message drops out when its launch price ends', () => {
    const list = [wp, { ...cal, enabled: true }]
    const cfg = { enabled: true, productIds: [cal.id, wp.id] }
    expect(activeAnnouncements('2026-12-31T23:59:00+05:30', cfg, list).map((p) => p.id)).toEqual([cal.id, wp.id])
    expect(activeAnnouncements('2027-01-01T00:00:00+05:30', cfg, list).map((p) => p.id)).toEqual([wp.id])
  })

  it('workshop pages promote only enabled products', () => {
    expect(workshopPromos().map((p) => p.id)).toEqual(['abundance-wallpapers-2027', 'mandala-affirmation-cards'])
    expect(workshopPromos([wp, { ...cal, enabled: true }]).map((p) => p.id))
      .toEqual(['abundance-wallpapers-2027', 'mandala-calendar-2027'])
  })
})
