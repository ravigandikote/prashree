/**
 * The header ticker: one scrolling line above the navbar on every public
 * page (src/components/AnnouncementBar.jsx). Edit `items` to change what it
 * says. Order here = order on screen.
 *
 * An item is either
 *   { productId }  — a shop product; its copy is that product's `announce`
 *                    in src/data/shop.js and it links to /shop/<id>. Skipped
 *                    while the product is disabled.
 *   { id, lead?, text, cta?, to? | href?, until? }
 *                  — any other message. `to` = a page on this site, `href` =
 *                    an outside link (opens in a new tab), neither = plain
 *                    text. `until` (ISO date-time, IST) removes it
 *                    automatically from that moment — set it to the day
 *                    after an event.
 */
import { getProduct, products } from './shop'

/* ── Outside booking links ── */
export const BOOKMYSHOW_SOUND_HEALING_URL =
  'https://in.bookmyshow.com/events/strangers-to-sound-a-healing-session/et0a08kxh3'
export const BOOKMYSHOW_MANDALA_WORKSHOP_URL =
  'https://in.bookmyshow.com/events/strangers-meet-up-mandala-art-therapy-workshop/et3iic72i2'

export const announcement = {
  enabled: true,
  speed: 60, // pixels per second
  items: [
    { productId: '21-day-money-manifestation-journal' },
    { productId: '2027-abundance-planner' },
    { productId: 'mandala-calendar-2027' }, // drops off by itself when the launch price ends (1 Jan)
    {
      id: 'sound-healing-2026-12-11',
      lead: 'Fri 11 Dec:',
      text: 'Sound Healing Session',
      cta: 'Book on BookMyShow',
      href: BOOKMYSHOW_SOUND_HEALING_URL,
      until: '2026-12-12T00:00:00+05:30',
    },
    {
      id: 'mandala-workshop-2026-12-12',
      lead: 'Sat 12 Dec:',
      text: 'Mandala Art Therapeutic Workshop',
      cta: 'Book on BookMyShow',
      href: BOOKMYSHOW_MANDALA_WORKSHOP_URL,
      until: '2026-12-13T00:00:00+05:30',
    },
    { productId: 'mandala-affirmation-cards' },
    { productId: 'abundance-wallpapers-2027' },
    {
      id: 'online-sessions-coming-soon',
      lead: 'Coming soon:',
      text: 'online sessions for Mandala Art and Janur Art',
    },
  ],
}

/** One ticker message, the same shape whatever its source. */
function normalise(item, list) {
  if (item.productId) {
    const product = getProduct(item.productId, list)
    if (!product?.announce) return null
    return { id: product.id, ...product.announce, to: `/shop/${product.id}` }
  }
  return item.text ? { ...item } : null
}

/**
 * The messages to show at `now`, in config order. Disabled products,
 * past `until` dates and a switched-off bar are left out.
 */
export function activeAnnouncements(now = new Date(), cfg = announcement, list = products) {
  if (!cfg.enabled) return []
  const t = new Date(now).getTime()
  return (cfg.items ?? [])
    .map((item) => normalise(item, list))
    .filter((m) => m && !(m.until && t >= new Date(m.until).getTime()))
}
