import { describe, it, expect } from 'vitest'
import {
  TOPMATE_URL, digitalProducts, mandalaCalendar2027 as cal,
  isLaunchPrice, priceAt, printedCopiesMailto,
} from './shop'

describe('Mandala Calendar 2027 pricing', () => {
  it('shows ₹199 with ₹299 struck through during launch', () => {
    expect(priceAt(cal, '2026-12-01T10:00:00+05:30')).toEqual({ price: 199, compareAt: 299, isLaunch: true })
  })

  it('launch price holds through 31 Dec 23:59:59 IST', () => {
    expect(isLaunchPrice(cal, '2026-12-31T23:59:59+05:30')).toBe(true)
    // same instant in UTC
    expect(isLaunchPrice(cal, '2026-12-31T18:29:59Z')).toBe(true)
  })

  it('switches to ₹299 at midnight IST on 1 Jan 2027', () => {
    expect(isLaunchPrice(cal, '2027-01-01T00:00:00+05:30')).toBe(false)
    expect(priceAt(cal, '2027-01-01T00:00:00+05:30')).toEqual({ price: 299, compareAt: null, isLaunch: false })
  })
})

describe('shop content', () => {
  it('every product buys through the single Topmate constant', () => {
    for (const p of digitalProducts) expect(p.buyUrl).toBe(TOPMATE_URL)
    expect(TOPMATE_URL).toMatch(/^https:\/\/topmate\.io\//)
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
