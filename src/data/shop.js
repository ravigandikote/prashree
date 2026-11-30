/**
 * Digital products sold through Topmate. /shop renders every entry in
 * `digitalProducts`; adding a product = adding an entry here (plus images
 * under public/images/<folder>/).
 *
 * Prices on this site are display-only — the charge happens on Topmate, so
 * when a launch window ends the Topmate price must be changed there too.
 */

/** The one place the Topmate checkout link lives. */
export const TOPMATE_URL = 'https://topmate.io/prashreearts/2434025'

export const SHOP_CONTACT_EMAIL = 'monica@prashreearts.com'

/** Every Topmate link: new tab, no opener. Spread onto <a>. */
export const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' }

export const mandalaCalendar2027 = {
  slug: 'mandala-calendar-2027',
  name: 'Mandala Calendar 2027',
  brand: 'PraShree Arts',
  buyUrl: TOPMATE_URL,
  regularPrice: 299,
  launchPrice: 199,
  // launch price runs to 31 Dec 2026 23:59 IST inclusive → ends at midnight IST
  launchEndsAt: '2027-01-01T00:00:00+05:30',
  launchEndsLabel: '31 December 2026, 23:59 IST',
  tagline: 'Twelve hand-drawn ink mandalas to carry you through the year.',
  included: [
    '12 original hand-drawn ink mandalas, one per month',
    'A theme and an abundance quote (money, investment & growth) for every month',
    'Monthly date grids',
    '5 colour themes',
    'A4 print-ready PDF — print at home, or order printed copies by email',
  ],
  themes: [
    'Classic Cream & Gold',
    'Royal Plum & Gold',
    'Emerald & Gold',
    'Midnight Navy & Gold',
    'Blush & Maroon',
  ],
  bonus: {
    discount: '10% off',
    workshops: ['Mandala Art', 'Sound Healing', 'Janur Art'],
  },
  images: {
    hero: {
      src: '/images/calendar-2027/topmate_cover_1_hero.png',
      alt: 'Mandala Calendar 2027 cover: the January page with a hand-drawn ink mandala, shown in cream, navy and plum themes',
    },
    themes: {
      src: '/images/calendar-2027/topmate_cover_2_themes.png',
      alt: 'The calendar in its five colour themes: Classic Cream & Gold, Royal Plum & Gold, Emerald & Gold, Midnight Navy & Gold, Blush & Maroon',
    },
    inside: {
      src: '/images/calendar-2027/topmate_cover_3_inside.png',
      alt: 'The twelve hand-drawn ink mandalas, one for each month, beside a list of what is inside the calendar',
    },
    thumbnail: {
      src: '/images/calendar-2027/topmate_thumbnail.png',
      alt: 'Mandala Calendar 2027 by PraShree Arts: an ink mandala on a cream cover',
    },
  },
}

export const digitalProducts = [mandalaCalendar2027]

/** Is the launch window still open at `now`? */
export function isLaunchPrice(product, now = new Date()) {
  return new Date(now).getTime() < new Date(product.launchEndsAt).getTime()
}

/** The price to show at `now`, plus the struck-through regular price during launch. */
export function priceAt(product, now = new Date()) {
  const launch = isLaunchPrice(product, now)
  return {
    price: launch ? product.launchPrice : product.regularPrice,
    compareAt: launch ? product.regularPrice : null,
    isLaunch: launch,
  }
}

/** Prefilled mailto for printed copies. */
export function printedCopiesMailto(product) {
  const subject = `Printed copies — ${product.name}`
  const body = `Hello Monica,\n\nI'd like printed copies of the ${product.name}.\n\nTheme:\nNumber of copies:\nDelivery city / PIN code:\n\nThank you.`
  return `mailto:${SHOP_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
