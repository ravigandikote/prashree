import { describe, it, expect } from 'vitest'
import {
  TOPMATE_WALLPAPERS_URL, TOPMATE_CALENDAR_URL, TOPMATE_CARDS_URL, TOPMATE_JOURNAL_URL, TOPMATE_PLANNER_URL, MONTHLY_ENERGIES_2027, products,
  abundanceWallpapers2027 as wp, mandalaCalendar2027 as cal, mandalaAffirmationCards as cards, moneyJournal as journal, abundancePlanner as planner,
  enabledProducts, getProduct, isLaunchPrice, priceAt, printedCopiesMailto, pairedProducts,
  workshopPromos,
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
  it('every product is on, the calendar included', () => {
    expect(wp.enabled).toBe(true)
    expect(cards.enabled).toBe(true)
    expect(cal.enabled).toBe(true)
  })

  it('enabledProducts and getProduct ignore disabled products', () => {
    expect(enabledProducts().map((p) => p.id)).toEqual(['21-day-money-manifestation-journal', '2027-abundance-planner', 'abundance-wallpapers-2027', 'mandala-affirmation-cards', 'mandala-calendar-2027'])
    expect(getProduct('abundance-wallpapers-2027')).toBe(wp)
    expect(getProduct('mandala-calendar-2027')).toBe(cal)
    expect(getProduct('mandala-calendar-2027', [{ ...cal, enabled: false }])).toBeNull()
    expect(getProduct('nope')).toBeNull()
  })

  it('the calendar takes its place in sort order', () => {
    const list = [wp, cal]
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
    expect(pairedProducts(cards).map((p) => p.id)).toEqual([journal.id, planner.id, wp.id, cal.id])
    expect(pairedProducts(wp).map((p) => p.id)).toEqual([journal.id, planner.id, cards.id, cal.id])
    expect(pairedProducts(cal).map((p) => p.id)).toEqual([journal.id, planner.id, cards.id, wp.id])
    expect(pairedProducts({ pairsWith: [cal.id, wp.id] }, [wp, { ...cal, enabled: false }]).map((p) => p.id)).toEqual([wp.id])
    expect(pairedProducts({})).toEqual([])
  })

  it('every product page cross-sells all the others, never itself', () => {
    for (const p of enabledProducts()) {
      expect(new Set(pairedProducts(p).map((x) => x.id))).toEqual(new Set(enabledProducts().filter((x) => x !== p).map((x) => x.id)))
    }
  })

  it('SEO title matches the brief once SEO.jsx adds the suffix', () => {
    expect(`${cards.seo.title} | PraShree Arts`).toBe('Mandala Affirmation Cards – 36 Printable Cards | PraShree Arts')
    expect(cards.images.hero.src).toBe('/images/affirmation-cards/Cards_Topmate_cover_1.png')
  })
})

describe('21-Day Money Manifestation Journal', () => {
  it('is the flagship: first in the shop and on the workshop cards', () => {
    expect(products[0]).toBe(journal)
    expect(journal.enabled).toBe(true)
    expect(journal.buyUrl).toBe(TOPMATE_JOURNAL_URL)
    expect(TOPMATE_JOURNAL_URL).toBe('https://topmate.io/prashreearts/2437276')
  })

  it('shows ₹299 with ₹359 struck through', () => {
    expect(priceAt(journal)).toEqual({ price: 299, compareAt: 359, isLaunch: false })
    expect(journal.ctaLabel).toBe('Start My 21 Days – ₹299')
  })

  it('carries the brief copy: weeks, daily, also inside, disclaimer, FAQ', () => {
    expect(journal.tagline).toBe('Change how you feel about money, one day at a time ✨')
    expect(journal.weeks.map((w) => `${w.label} · ${w.name}`)).toEqual(['Week 1 · Awareness', 'Week 2 · Alignment', 'Week 3 · Expansion'])
    expect(journal.weeks.every((w) => w.accent === '#b58c3d')).toBe(true)
    expect(journal.daily).toHaveLength(5)
    expect(journal.alsoInside).toHaveLength(7)
    expect(journal.disclaimer).toBe('A tool for reflection and habit-building, not financial advice.')
    expect(journal.faq.map((f) => f.q)).toEqual([
      'Can I use it on my iPad or tablet?', 'How do I print it?', 'What if I miss a day?', 'Is this financial advice?',
    ])
    expect(journal.faq[3].a).toMatch(/reflection and habit-building/)
  })

  it('cross-sells the cards and wallpapers under its own heading', () => {
    expect(pairedProducts(journal).map((p) => p.id)).toEqual([planner.id, cards.id, wp.id, cal.id])
    expect(journal.pairsTitle).toBe('Complete your abundance ritual')
  })

  it('SEO title matches the brief once SEO.jsx adds the suffix', () => {
    expect(`${journal.seo.title} | PraShree Arts`).toBe('21-Day Money Manifestation Journal – Printable & GoodNotes | PraShree Arts')
    expect(journal.images.hero.src).toBe('/images/money-journal/Journal_Topmate_cover_1.png')
  })
})

describe('2027 Abundance Planner', () => {
  it('comes right after the journal', () => {
    expect(products.slice(0, 2)).toEqual([journal, planner])
    expect(planner.enabled).toBe(true)
    expect(planner.buyUrl).toBe(TOPMATE_PLANNER_URL)
    expect(TOPMATE_PLANNER_URL).toBe('https://topmate.io/prashreearts/2437348')
  })

  it('shows ₹499 with ₹599 struck through', () => {
    expect(priceAt(planner)).toEqual({ price: 499, compareAt: 599, isLaunch: false })
    expect(planner.ctaLabel).toBe('Get My 2027 Planner – ₹499')
  })

  it('carries the brief copy: features, energies, format, disclaimer, FAQ', () => {
    expect(planner.tagline).toBe('Plan your most abundant year yet ✨')
    expect(planner.features.map((f) => f.name)).toEqual(['Plan', 'Save & grow', 'Reflect'])
    expect(planner.features.every((f) => f.accent === '#b58c3d')).toBe(true)
    expect(planner.energies.map((e) => `${e.month} ${e.energy}`).join(' · ')).toBe(
      'Jan New Beginnings · Feb Patience · Mar Growth · Apr Gratitude · May Direction · Jun Discipline · Jul Flow · Aug Grace · Sep Optimism · Oct Victory · Nov Light · Dec Fulfilment',
    )
    expect(planner.caption).toBe('110 pages · tap-to-jump tabs · print or GoodNotes')
    expect(planner.disclaimer).toBe('A planning tool, not financial advice.')
    expect(planner.faq.map((f) => f.q)).toEqual([
      'Can I use it on my iPad or tablet?', 'Can I print it?', 'Which day do the weeks start on?', 'Is this financial advice?',
    ])
  })

  it('shares one list of energies with the wallpapers', () => {
    expect(planner.energies).toBe(MONTHLY_ENERGIES_2027)
    expect(wp.energies).toBe(MONTHLY_ENERGIES_2027)
  })

  it('cross-sells the journal, cards and wallpapers under its own heading', () => {
    expect(pairedProducts(planner).map((p) => p.id)).toEqual([journal.id, cards.id, wp.id, cal.id])
    expect(planner.pairsTitle).toBe('Complete your abundance ritual')
  })

  it('SEO title matches the brief once SEO.jsx adds the suffix', () => {
    expect(`${planner.seo.title} | PraShree Arts`).toBe('2027 Abundance Planner – Printable & GoodNotes Budget Planner | PraShree Arts')
    expect(planner.images.hero.src).toBe('/images/abundance-planner/Planner_Topmate_cover_1.png')
  })
})

describe('Mandala Calendar 2027 pricing', () => {
  it('shows ₹299 with ₹359 struck through, with no end date', () => {
    expect(priceAt(cal, '2026-12-19T10:00:00+05:30')).toEqual({ price: 299, compareAt: 359, isLaunch: false })
    expect(priceAt(cal, '2027-06-01T10:00:00+05:30')).toEqual({ price: 299, compareAt: 359, isLaunch: false })
    expect(isLaunchPrice(cal)).toBe(false)
  })

  it('a dated launch price (still supported for future products) holds to its end, then reverts', () => {
    const launch = { price: 299, launchPrice: 199, launchEndsAt: '2027-01-01T00:00:00+05:30' }
    expect(priceAt(launch, '2026-12-31T23:59:59+05:30')).toEqual({ price: 199, compareAt: 299, isLaunch: true })
    expect(isLaunchPrice(launch, '2026-12-31T18:29:59Z')).toBe(true)
    expect(priceAt(launch, '2027-01-01T00:00:00+05:30')).toEqual({ price: 299, compareAt: null, isLaunch: false })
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

describe('workshop promos', () => {
  it('workshop pages promote only enabled products', () => {
    expect(workshopPromos().map((p) => p.id)).toEqual(['21-day-money-manifestation-journal', '2027-abundance-planner', 'mandala-affirmation-cards'])
    expect(workshopPromos(products, 2).map((p) => p.id)).toEqual(['21-day-money-manifestation-journal', '2027-abundance-planner'])
    // the chosen list never brings back a disabled product
    expect(workshopPromos(products, 3, [cal.id, wp.id]).map((p) => p.id)).toEqual([cal.id, wp.id])
    expect(workshopPromos([wp, { ...cal, enabled: false }], 3, [cal.id, wp.id]).map((p) => p.id)).toEqual([wp.id])
    // without a list: shop order, capped at three
    expect(workshopPromos(products, 3, null).map((p) => p.id))
      .toEqual(['21-day-money-manifestation-journal', '2027-abundance-planner', 'abundance-wallpapers-2027'])
    expect(workshopPromos([wp, { ...cal, enabled: true }], 3, null).map((p) => p.id))
      .toEqual(['abundance-wallpapers-2027', 'mandala-calendar-2027'])
  })
})
