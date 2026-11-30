import { describe, it, expect } from 'vitest'
import {
  TOPMATE_WALLPAPERS_URL, TOPMATE_CALENDAR_URL, products,
  abundanceWallpapers2027 as wp, mandalaCalendar2027 as cal,
  enabledProducts, getProduct, isLaunchPrice, priceAt, printedCopiesMailto,
  activeAnnouncement, workshopPromos,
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
    for (const p of products) expect(p.buyUrl).toMatch(/^https:\/\/topmate\.io\//)
    expect(TOPMATE_WALLPAPERS_URL).not.toBe(TOPMATE_CALENDAR_URL)
  })
})

describe('enabled flag', () => {
  it('wallpapers are on, the calendar is on hold', () => {
    expect(wp.enabled).toBe(true)
    expect(cal.enabled).toBe(false)
  })

  it('enabledProducts and getProduct ignore disabled products', () => {
    expect(enabledProducts().map((p) => p.id)).toEqual(['abundance-wallpapers-2027'])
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
  it('announces the wallpapers today', () => {
    expect(activeAnnouncement('2026-12-01T10:00:00+05:30')?.id).toBe('abundance-wallpapers-2027')
    expect(wp.announce.text).toBe('Abundance Wallpapers 2027, 120 mandala wallpapers for ₹99')
  })

  it('stays silent when the bar is off or its product is disabled', () => {
    expect(activeAnnouncement(new Date(), { enabled: false, productId: wp.id })).toBeNull()
    expect(activeAnnouncement(new Date(), { enabled: true, productId: cal.id })).toBeNull()
  })

  it('a re-enabled calendar announcement ends with its launch price', () => {
    const list = [wp, { ...cal, enabled: true }]
    const cfg = { enabled: true, productId: cal.id }
    expect(activeAnnouncement('2026-12-31T23:59:00+05:30', cfg, list)?.id).toBe(cal.id)
    expect(activeAnnouncement('2027-01-01T00:00:00+05:30', cfg, list)).toBeNull()
  })

  it('workshop pages promote only enabled products', () => {
    expect(workshopPromos().map((p) => p.id)).toEqual(['abundance-wallpapers-2027'])
    expect(workshopPromos([wp, { ...cal, enabled: true }]).map((p) => p.id))
      .toEqual(['abundance-wallpapers-2027', 'mandala-calendar-2027'])
  })
})
