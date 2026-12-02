import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { clients, websitesContent } from './websites'

describe('websites content', () => {
  it('keeps the meta description within 160 characters', () => {
    expect(websitesContent.meta.description.length).toBeLessThanOrEqual(160)
  })

  it('gives every client an https link, alt text and both image sizes', () => {
    expect(clients.length).toBeGreaterThan(0)
    for (const c of clients) {
      expect(c.url).toMatch(/^https:\/\//)
      expect(c.image.alt.length).toBeGreaterThan(20)
      for (const w of [800, 1600]) expect(existsSync(`public${c.image.base}-${w}.jpg`)).toBe(true)
    }
  })

  it('lists Eco Cottage', () => {
    expect(clients.map((c) => c.id)).toContain('eco-cottage')
  })
})
