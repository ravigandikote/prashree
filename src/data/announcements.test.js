import { describe, it, expect } from 'vitest'
import {
  announcement, activeAnnouncements,
  BOOKMYSHOW_SOUND_HEALING_URL, BOOKMYSHOW_MANDALA_WORKSHOP_URL,
} from './announcements'
import { abundanceWallpapers2027 as wp, mandalaCalendar2027 as cal, products } from './shop'

const ids = (list) => list.map((m) => m.id)
const line = (m) => [m.lead, m.text, m.cta && `→ ${m.cta}`].filter(Boolean).join(' ')

describe('header ticker', () => {
  it('early December: the journal, the planner, the calendar, both December events, the cards and wallpapers, then online sessions', () => {
    expect(ids(activeAnnouncements('2026-12-01T10:00:00+05:30'))).toEqual([
      '21-day-money-manifestation-journal',
      '2027-abundance-planner',
      'mandala-calendar-2027',
      'sound-healing-2026-12-11',
      'mandala-workshop-2026-12-12',
      'mandala-affirmation-cards',
      'abundance-wallpapers-2027',
      'online-sessions-coming-soon',
    ])
  })

  it('carries the agreed copy and links', () => {
    const [journal, planner, calendar, sound, mandala, cards, wallpapers, online] = activeAnnouncements('2026-12-01T10:00:00+05:30')
    expect(line(calendar)).toBe('New: Mandala Calendar 2027, launch price ₹199 until 31 Dec → See it')
    expect(calendar.to).toBe('/shop/mandala-calendar-2027')
    expect(line(planner)).toBe('🗓️ New: 2027 Abundance Planner, budgets, weekly plans & mandala energies for ₹499 → Plan your year')
    expect(planner.to).toBe('/shop/2027-abundance-planner')
    expect(line(journal)).toBe('📖 New: 21-Day Money Manifestation Journal, start your abundance journey for ₹299 → Begin')
    expect(journal.to).toBe('/shop/21-day-money-manifestation-journal')
    expect(line(sound)).toBe('Fri 11 Dec: Sound Healing Session → Book on BookMyShow')
    expect(sound.href).toBe(BOOKMYSHOW_SOUND_HEALING_URL)
    expect(line(mandala)).toBe('Sat 12 Dec: Mandala Art Therapeutic Workshop → Book on BookMyShow')
    expect(mandala.href).toBe(BOOKMYSHOW_MANDALA_WORKSHOP_URL)
    expect(line(cards)).toBe('✨ New: Mandala Affirmation Cards, 36 printable cards for ₹149 → Get them')
    expect(cards.to).toBe('/shop/mandala-affirmation-cards')
    expect(line(wallpapers)).toBe('📱 Abundance Wallpapers 2027, 120 mandala wallpapers for ₹99 → Get them')
    expect(line(online)).toBe('Coming soon: online sessions for Mandala Art and Janur Art')
    expect(online.to ?? online.href).toBeUndefined()
  })

  it('the BookMyShow links point at the two events', () => {
    expect(BOOKMYSHOW_SOUND_HEALING_URL).toMatch(/^https:\/\/in\.bookmyshow\.com\/events\/.+\/et0a08kxh3$/)
    expect(BOOKMYSHOW_MANDALA_WORKSHOP_URL).toMatch(/^https:\/\/in\.bookmyshow\.com\/events\/.+\/et3iic72i2$/)
  })

  it('each event stays up through its day (IST) and drops off at midnight', () => {
    expect(ids(activeAnnouncements('2026-12-11T23:59:00+05:30'))).toContain('sound-healing-2026-12-11')
    expect(ids(activeAnnouncements('2026-12-12T00:00:00+05:30'))).not.toContain('sound-healing-2026-12-11')
    expect(ids(activeAnnouncements('2026-12-12T23:59:00+05:30'))).toContain('mandala-workshop-2026-12-12')
    expect(ids(activeAnnouncements('2026-12-13T00:00:00+05:30'))).toEqual([
      '21-day-money-manifestation-journal', '2027-abundance-planner', 'mandala-calendar-2027', 'mandala-affirmation-cards', 'abundance-wallpapers-2027', 'online-sessions-coming-soon',
    ])
  })

  it('skips disabled and unknown products', () => {
    const cfg = { enabled: true, items: [{ productId: cal.id }, { productId: 'nope' }, { productId: wp.id }] }
    const at = '2026-12-19T10:00:00+05:30'
    expect(ids(activeAnnouncements(at, cfg))).toEqual([cal.id, wp.id])
    expect(ids(activeAnnouncements(at, cfg, [wp, { ...cal, enabled: false }]))).toEqual([wp.id])
  })

  it('the calendar message runs through 31 Dec and stops when the launch price ends', () => {
    expect(ids(activeAnnouncements('2026-12-31T23:59:00+05:30'))).toContain('mandala-calendar-2027')
    expect(ids(activeAnnouncements('2027-01-01T00:00:00+05:30'))).not.toContain('mandala-calendar-2027')
  })

  it('is empty when switched off', () => {
    expect(activeAnnouncements(new Date(), { ...announcement, enabled: false })).toEqual([])
    expect(activeAnnouncements(new Date(), { enabled: true })).toEqual([])
  })

  it('message ids are unique, and every link is either on-site or https', () => {
    const all = activeAnnouncements('2026-12-01T10:00:00+05:30', announcement, products)
    expect(new Set(ids(all)).size).toBe(all.length)
    for (const m of all) {
      if (m.to) expect(m.to).toMatch(/^\//)
      if (m.href) expect(m.href).toMatch(/^https:\/\//)
    }
  })
})
