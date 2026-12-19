/**
 * The shop's single source of truth. Every shop UI — /shop grid, product
 * pages, announcement bar, Home band, workshop-page cards, sitemap — renders
 * from `products` below. Adding the next digital product = one new entry
 * here (plus its images under public/images/<folder>/).
 *
 * `enabled: false` hides a product everywhere (listing, product page, promos,
 * sitemap) without deleting it. Prices here are display-only: the charge
 * happens on Topmate, so a price change must be made on Topmate too.
 */

/* ── Topmate checkout links — one entry per product, nowhere else ── */
export const TOPMATE_WALLPAPERS_URL = 'https://topmate.io/prashreearts/2434686'
export const TOPMATE_CALENDAR_URL = 'https://topmate.io/prashreearts/2434025'
export const TOPMATE_CARDS_URL = 'https://topmate.io/prashreearts/2435983'
export const TOPMATE_JOURNAL_URL = 'https://topmate.io/prashreearts/2437276'
export const TOPMATE_PLANNER_URL = 'https://topmate.io/prashreearts/2437348'

export const SHOP_CONTACT_EMAIL = 'monica@prashreearts.com'

/** Every Topmate link: new tab, no opener. Spread onto <a>. */
export const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' }

/** The twelve monthly energies of 2027 — shared by the wallpapers and the planner. */
export const MONTHLY_ENERGIES_2027 = [
    { month: 'Jan', energy: 'New Beginnings' },
    { month: 'Feb', energy: 'Patience' },
    { month: 'Mar', energy: 'Growth' },
    { month: 'Apr', energy: 'Gratitude' },
    { month: 'May', energy: 'Direction' },
    { month: 'Jun', energy: 'Discipline' },
    { month: 'Jul', energy: 'Flow' },
    { month: 'Aug', energy: 'Grace' },
    { month: 'Sep', energy: 'Optimism' },
    { month: 'Oct', energy: 'Victory' },
    { month: 'Nov', energy: 'Light' },
    { month: 'Dec', energy: 'Fulfilment' },
]

const COLOUR_THEMES = [
  'Classic Cream & Gold',
  'Royal Plum & Gold',
  'Emerald & Gold',
  'Midnight Navy & Gold',
  'Blush & Maroon',
]

/* ── 21-Day Money Manifestation Journal (flagship) ── */
export const moneyJournal = {
  id: '21-day-money-manifestation-journal',
  enabled: true,
  sortOrder: 1, // flagship: first in the shop, the workshop cards and the cross-sells
  layout: 'journal',
  name: '21-Day Money Manifestation Journal',
  brand: 'PraShree Arts',
  tagline: 'Change how you feel about money, one day at a time ✨',
  description:
    "A guided 21-day journey of affirmations, reflections and small money actions, with PraShree Arts' hand-drawn mandalas to keep you calm and focused.",
  // regular price, struck through while `salePrice` is set (same as on Topmate)
  price: 359,
  salePrice: 299,
  buyUrl: TOPMATE_JOURNAL_URL,
  // feature blocks: `accent` is used only as a thin rule + dot; text stays ink
  weeks: [
    { label: 'Week 1', name: 'Awareness', about: 'Notice your money, habits and beliefs, without judgement', accent: '#b58c3d' },
    { label: 'Week 2', name: 'Alignment', about: 'Build simple habits: spend with intention, save with joy', accent: '#b58c3d' },
    { label: 'Week 3', name: 'Expansion', about: 'Learn, give, receive and step into your abundant future', accent: '#b58c3d' },
  ],
  daily: [
    'Affirmation written three times',
    'Reflection prompt',
    'Three gratitudes',
    'One small money action',
    'Spent / saved / invested / received tracker',
  ],
  alsoInside: [
    'My money story',
    'My intentions',
    '21-day habit tracker',
    '21-day savings challenge',
    '3 weekly reviews',
    'Letter to my future self',
    'Certificate of completion',
  ],
  includes: [
    '37-page A4 PDF',
    'Print it, or use it in GoodNotes / Notability with clickable links to every day',
    'Instant download after purchase',
  ],
  caption: '37 pages · print or GoodNotes',
  checkoutNote: 'Secure checkout & instant download via Topmate (UPI, cards)',
  disclaimer: 'A tool for reflection and habit-building, not financial advice.',
  ctaLabel: 'Start My 21 Days – ₹299',
  seo: {
    // SEO.jsx appends " | PraShree Arts"
    title: '21-Day Money Manifestation Journal – Printable & GoodNotes',
    description:
      'A guided 21-day money journal: daily affirmations, reflections and small money actions, with hand-drawn mandalas. 37-page A4 PDF for print or GoodNotes. ₹299.',
    keywords: ['money manifestation journal', '21 day manifestation journal', 'abundance journal', 'GoodNotes journal India', 'printable money journal', 'mandala journal'],
  },
  faq: [
    {
      q: 'Can I use it on my iPad or tablet?',
      a: 'Yes. Open it in GoodNotes, Notability or any PDF app; the links to every day are clickable.',
    },
    {
      q: 'How do I print it?',
      a: 'Print on A4 paper at Actual size (100%).',
    },
    {
      q: 'What if I miss a day?',
      a: 'Simply continue where you left off. Be honest, not perfect.',
    },
    {
      q: 'Is this financial advice?',
      a: "No. It's a tool for reflection and habit-building. For financial decisions, please speak to a qualified professional.",
    },
  ],
  pairsWith: ['2027-abundance-planner', 'mandala-affirmation-cards', 'abundance-wallpapers-2027', 'mandala-calendar-2027'],
  pairsTitle: 'Complete your abundance ritual',
  workshopLink: {
    text: 'Love these mandalas? Learn to draw your own at our Mandala Art Therapeutic Workshops',
    to: '/workshops',
  },
  promo: {
    title: 'Begin your 21 days: Money Manifestation Journal',
    body: 'Daily affirmations, reflections and small money actions, with hand-drawn mandalas.',
    cta: 'View the journal',
  },
  announce: {
    lead: '📖 New:',
    text: '21-Day Money Manifestation Journal, start your abundance journey for ₹299',
    cta: 'Begin',
  },
  images: {
    hero: {
      src: '/images/money-journal/Journal_Topmate_cover_1.png',
      width: 1280, height: 780,
      alt: 'The 21-Day Money Manifestation Journal: a cover with three black-and-white hand-drawn mandalas, resting on a Day 1 page',
    },
    inside: {
      src: '/images/money-journal/Journal_Topmate_cover_2.png',
      width: 1280, height: 780,
      alt: 'Inside the journal: the Awareness week opener, a Day 1 page, the habit tracker, the savings challenge and the certificate of completion',
    },
    thumbnail: {
      src: '/images/money-journal/Journal_Topmate_thumbnail.png',
      width: 600, height: 600,
      alt: '21-Day Money Manifestation Journal by PraShree Arts',
    },
  },
  // QR to the Topmate page, for print/offline use (not shown on the site yet; file still to come)
  qr: {
    src: '/images/money-journal/QR_21-Day_Money_Manifestation_Journal.png',
    width: 820, height: 820,
    alt: 'QR code linking to the 21-Day Money Manifestation Journal on Topmate',
  },
}

/* ── 2027 Abundance Planner ── */
export const abundancePlanner = {
  id: '2027-abundance-planner',
  enabled: true,
  sortOrder: 2, // right after the journal
  layout: 'planner',
  name: '2027 Abundance Planner',
  brand: 'PraShree Arts',
  tagline: 'Plan your most abundant year yet ✨',
  description:
    'A complete 2027 planner with monthly budgets, weekly plans and a hand-drawn mandala energy for every month.',
  // regular price, struck through while `salePrice` is set (same as on Topmate)
  price: 599,
  salePrice: 499,
  buyUrl: TOPMATE_PLANNER_URL,
  // feature blocks: `accent` is used only as a thin rule + dot; text stays ink
  features: [
    { name: 'Plan', about: '2027 at a glance, vision & goals, 12 monthly calendars and 53 weekly pages', accent: '#b58c3d' },
    { name: 'Save & grow', about: 'Monthly budgets (planned vs actual), a yearly money overview and a savings & investment log', accent: '#b58c3d' },
    { name: 'Reflect', about: 'Monthly reviews, habit and gratitude trackers, and a year in review', accent: '#b58c3d' },
  ],
  energies: MONTHLY_ENERGIES_2027,
  includes: [
    '110-page A4 PDF',
    'Tap-to-jump month tabs and week links for GoodNotes / Notability, or print at home',
    'Instant download after purchase',
  ],
  caption: '110 pages · tap-to-jump tabs · print or GoodNotes',
  checkoutNote: 'Secure checkout & instant download via Topmate (UPI, cards)',
  disclaimer: 'A planning tool, not financial advice.',
  ctaLabel: 'Get My 2027 Planner – ₹499',
  seo: {
    // SEO.jsx appends " | PraShree Arts"
    title: '2027 Abundance Planner – Printable & GoodNotes Budget Planner',
    description:
      'A 2027 planner with monthly budgets, 53 weekly pages and a hand-drawn mandala energy for every month. 110-page A4 PDF for GoodNotes or print. ₹499.',
    keywords: ['2027 planner', 'abundance planner', 'budget planner India', 'GoodNotes planner 2027', 'printable planner 2027', 'mandala planner'],
  },
  faq: [
    {
      q: 'Can I use it on my iPad or tablet?',
      a: 'Yes. Open it in GoodNotes, Notability or any PDF app; the month tabs and week links take you straight to any page.',
    },
    {
      q: 'Can I print it?',
      a: 'Yes. Print on A4 paper at Actual size (100%). You can print only the months you need.',
    },
    {
      q: 'Which day do the weeks start on?',
      a: 'Monday. Sundays are highlighted.',
    },
    {
      q: 'Is this financial advice?',
      a: "No. It's a planning tool. For financial decisions, please speak to a qualified professional.",
    },
  ],
  pairsWith: ['21-day-money-manifestation-journal', 'mandala-affirmation-cards', 'abundance-wallpapers-2027', 'mandala-calendar-2027'],
  pairsTitle: 'Complete your abundance ritual',
  workshopLink: {
    text: 'Love these mandalas? Learn to draw your own at our Mandala Art Therapeutic Workshops',
    to: '/workshops',
  },
  promo: {
    title: 'Plan your year: 2027 Abundance Planner',
    body: 'Monthly budgets, weekly plans and a hand-drawn mandala energy for every month.',
    cta: 'View the planner',
  },
  announce: {
    lead: '🗓️ New:',
    text: '2027 Abundance Planner, budgets, weekly plans & mandala energies for ₹499',
    cta: 'Plan your year',
  },
  images: {
    hero: {
      src: '/images/abundance-planner/Planner_Topmate_cover_1.png',
      width: 1280, height: 780,
      alt: 'The 2027 Abundance Planner: a cover with a black-and-white hand-drawn mandala, resting on a monthly calendar page',
    },
    inside: {
      src: '/images/abundance-planner/Planner_Topmate_cover_2.png',
      width: 1280, height: 780,
      alt: 'Inside the planner: the January "New Beginnings" opener, a monthly calendar, a monthly budget, a weekly page and 2027 at a glance',
    },
    thumbnail: {
      src: '/images/abundance-planner/Planner_Topmate_thumbnail.png',
      width: 600, height: 600,
      alt: '2027 Abundance Planner by PraShree Arts',
    },
  },
  // QR to the Topmate page, for print/offline use (not shown on the site yet; file still to come)
  qr: {
    src: '/images/abundance-planner/QR_2027_Abundance_Planner.png',
    width: 820, height: 820,
    alt: 'QR code linking to the 2027 Abundance Planner on Topmate',
  },
}

/* ── Abundance Wallpapers 2027 ── */
export const abundanceWallpapers2027 = {
  id: 'abundance-wallpapers-2027',
  enabled: true,
  sortOrder: 3,
  layout: 'wallpapers',
  name: 'Abundance Wallpapers 2027',
  brand: 'PraShree Arts',
  tagline: 'Your lock screen can do more ✨',
  description:
    '12 hand-drawn mandalas, one for every month of 2027, each with its own energy and an affirmation for money, growth and positivity.',
  price: 99,
  buyUrl: TOPMATE_WALLPAPERS_URL,
  includes: [
    '60 phone wallpapers (12 months × 5 colour themes), sized for all modern phones, with the top left clear for the lock-screen clock',
    '60 desktop wallpapers (2560 × 1440)',
    '5 colour themes: Classic Cream & Gold, Royal Plum & Gold, Emerald & Gold, Midnight Navy & Gold, Blush & Maroon',
    'A "Start Here" PDF guide for iPhone, Android, Windows and Mac',
    'Instant download after purchase',
  ],
  themes: COLOUR_THEMES,
  energies: MONTHLY_ENERGIES_2027,
  checkoutNote: 'Secure checkout & instant download via Topmate (UPI, cards)',
  ctaLabel: 'Download Now – ₹99',
  seo: {
    // SEO.jsx appends " | PraShree Arts"
    title: 'Abundance Wallpapers 2027 – Mandala Phone & Desktop Wallpapers',
    description:
      '12 hand-drawn mandala wallpapers for 2027, each with a monthly energy and affirmation. 120 phone and desktop files in 5 colour themes. ₹99, instant download.',
    keywords: ['mandala wallpaper', 'mandala phone wallpaper', 'abundance wallpaper 2027', 'affirmation wallpaper', 'lock screen wallpaper India', 'mandala desktop wallpaper'],
  },
  workshopLink: {
    text: 'Love these mandalas? Learn to draw your own at our Mandala Art Therapeutic Workshops',
    to: '/workshops',
  },
  // small card on /learn and /workshops (the workshop booking stays the main CTA)
  promo: {
    title: 'Take the practice with you: Abundance Wallpapers 2027',
    body: '12 hand-drawn mandalas with a monthly energy & affirmation for your screens.',
    cta: 'View wallpapers',
  },
  // header ticker copy (which products appear, and in what order: src/data/announcements.js)
  announce: {
    lead: '📱',
    text: 'Abundance Wallpapers 2027, 120 mandala wallpapers for ₹99',
    cta: 'Get them',
  },
  faq: [
    {
      q: 'How do I set it as my wallpaper?',
      a: 'The "Start Here" guide in your download walks through it step by step. On iPhone: Photos → Share → Use as Wallpaper. On Android: Gallery → Set as wallpaper.',
    },
    { q: 'Will it fit my phone?', a: 'Yes. The phone wallpapers are sized for all modern phones.' },
    {
      q: 'Can I share the files?',
      a: "They're for your personal use only. Please don't resell or share the files.",
    },
  ],
  // Instagram reel — not posted yet; the page shows the reel link once this is set
  reelUrl: null,
  // "Pairs beautifully with" row (disabled products are skipped)
  pairsWith: ['21-day-money-manifestation-journal', '2027-abundance-planner', 'mandala-affirmation-cards', 'mandala-calendar-2027'],
  images: {
    hero: {
      src: '/images/wallpapers-2027/Wallpapers_Topmate_cover_1.png',
      width: 1280, height: 780,
      // one alt for the art-directed <picture> (wide cover on tablet/desktop, tall reel cover on phones)
      alt: 'Abundance Wallpapers 2027: hand-drawn ink mandala wallpapers shown on phone screens, in cream, plum, emerald, navy and blush themes',
    },
    heroMobile: {
      src: '/images/wallpapers-2027/Reel_Cover_Abundance_Wallpapers_2027.png',
      width: 1080, height: 1920,
      alt: 'A phone lock screen with the January "New Beginnings" mandala from Abundance Wallpapers 2027 under the clock',
    },
    desktop: {
      src: '/images/wallpapers-2027/Wallpapers_Topmate_cover_2.png',
      width: 1280, height: 780,
      alt: 'A laptop showing the desktop version of an Abundance Wallpapers 2027 mandala',
    },
    thumbnail: {
      src: '/images/wallpapers-2027/Wallpapers_Topmate_thumbnail.png',
      width: 600, height: 600,
      alt: 'Abundance Wallpapers 2027 by PraShree Arts',
    },
  },
}

/* ── Mandala Affirmation Cards ── */
export const mandalaAffirmationCards = {
  id: 'mandala-affirmation-cards',
  enabled: true,
  sortOrder: 4,
  layout: 'cards',
  name: 'Mandala Affirmation Cards',
  brand: 'PraShree Arts',
  tagline: 'Pull a card. Set your day. ✨',
  description:
    "36 printable affirmation cards featuring PraShree Arts' hand-drawn mandalas, in three suits: Abundance, Wellbeing and Peace & Love.",
  // regular price, struck through while `salePrice` is set (same as on Topmate)
  price: 299,
  salePrice: 149,
  buyUrl: TOPMATE_CARDS_URL,
  // `accent` is used only as a thin rule + swatch on the suit block; text stays ink
  suits: [
    { name: 'Abundance', about: 'Money, growth and opportunity', accent: '#b58c3d' },
    { name: 'Wellbeing', about: 'Body, mind and rest', accent: '#1f5a46' },
    { name: 'Peace & Love', about: 'Heart, home and relationships', accent: '#5a2a56' },
  ],
  includes: [
    'Print-ready A4 PDF: 9 cards per sheet, crop marks and matching card backs',
    'Simple printing and cutting guide (home printer or print shop)',
    'A daily ritual and a three-card spread',
    'Bonus: all 36 cards as phone images for Stories or wallpaper',
    'Instant download after purchase',
  ],
  caption: '36 cards · 12 mandalas · 3 suits',
  checkoutNote: 'Secure checkout & instant download via Topmate (UPI, cards)',
  ctaLabel: 'Get the Cards – ₹149',
  seo: {
    // SEO.jsx appends " | PraShree Arts"
    title: 'Mandala Affirmation Cards – 36 Printable Cards',
    description:
      '36 printable affirmation cards with hand-drawn mandalas in three suits: Abundance, Wellbeing and Peace & Love. Print-ready A4 PDF, ₹149, instant download.',
    keywords: ['mandala affirmation cards', 'printable affirmation cards', 'affirmation cards India', 'mandala cards', 'abundance affirmations', 'daily affirmation cards'],
  },
  faq: [
    {
      q: 'How do I print them?',
      a: 'Print the A4 PDF on 250–300 gsm card at Actual size (100%). For double-sided cards, choose "flip on long edge" so the backs line up.',
    },
    {
      q: 'Do I need a special printer?',
      a: 'No. Any home printer works, or take the PDF to a local print shop.',
    },
    {
      q: 'Can I share or resell them?',
      a: "They're for your personal use only. Please don't resell or share the files.",
    },
  ],
  pairsWith: ['21-day-money-manifestation-journal', '2027-abundance-planner', 'abundance-wallpapers-2027', 'mandala-calendar-2027'],
  workshopLink: {
    text: 'Love these mandalas? Learn to draw your own at our Mandala Art Therapeutic Workshops',
    to: '/workshops',
  },
  promo: {
    title: 'Pull a card, set your day: Mandala Affirmation Cards',
    body: '36 printable cards with hand-drawn mandalas, in three suits: Abundance, Wellbeing and Peace & Love.',
    cta: 'View the cards',
  },
  announce: {
    lead: '✨ New:',
    text: 'Mandala Affirmation Cards, 36 printable cards for ₹149',
    cta: 'Get them',
  },
  images: {
    hero: {
      src: '/images/affirmation-cards/Cards_Topmate_cover_1.png',
      width: 1280, height: 780,
      alt: 'Mandala Affirmation Cards: four printed cards fanned out, each with a black-and-white hand-drawn mandala, from the Wellbeing and Peace & Love suits',
    },
    grid: {
      src: '/images/affirmation-cards/Cards_Topmate_cover_2.png',
      width: 1280, height: 780,
      alt: 'Twelve affirmation cards in rows, four from each suit, with mandalas and affirmations such as Overflow, Healing, Calm and Peace',
    },
    thumbnail: {
      src: '/images/affirmation-cards/Cards_Topmate_thumbnail.png',
      width: 600, height: 600,
      alt: 'Mandala Affirmation Cards by PraShree Arts',
    },
  },
  // QR to the Topmate page, for print/offline use (not shown on the site yet)
  qr: {
    src: '/images/affirmation-cards/QR_Mandala_Affirmation_Cards.png',
    width: 820, height: 820,
    alt: 'QR code linking to the Mandala Affirmation Cards on Topmate',
  },
}

/* ── Mandala Calendar 2027 — ON HOLD (artwork being replaced) ── */
export const mandalaCalendar2027 = {
  id: 'mandala-calendar-2027',
  enabled: true, // live again on Topmate (2026-12-19); false hides it everywhere
  sortOrder: 5,
  layout: 'calendar',
  name: 'Mandala Calendar 2027',
  brand: 'PraShree Arts',
  tagline: 'Twelve hand-drawn ink mandalas to carry you through the year.',
  description:
    'Twelve hand-drawn ink mandalas, a theme and an abundance quote for every month, five colour themes, as an A4 print-ready PDF.',
  price: 299, // regular price
  launchPrice: 199,
  // launch price runs to 31 Dec 2026 23:59 IST inclusive → ends at midnight IST
  launchEndsAt: '2027-01-01T00:00:00+05:30',
  launchEndsLabel: '31 December 2026, 23:59 IST',
  buyUrl: TOPMATE_CALENDAR_URL,
  pairsWith: ['21-day-money-manifestation-journal', '2027-abundance-planner', 'mandala-affirmation-cards', 'abundance-wallpapers-2027'],
  ctaLabel: 'Buy now',
  seo: {
    title: 'Mandala Calendar 2027 – Printable A4 Mandala Calendar',
    description:
      'Mandala Calendar 2027: 12 hand-drawn ink mandalas, monthly abundance quotes, 5 colour themes. A4 print-ready PDF by PraShree Arts.',
    keywords: ['mandala calendar 2027', 'printable mandala calendar', 'hand-drawn mandala calendar', 'A4 printable calendar 2027'],
  },
  includes: [
    '12 original hand-drawn ink mandalas, one per month',
    'A theme and an abundance quote (money, investment & growth) for every month',
    'Monthly date grids',
    '5 colour themes',
    'A4 print-ready PDF — print at home, or order printed copies by email',
  ],
  themes: COLOUR_THEMES,
  bonus: {
    discount: '10% off',
    workshops: ['Mandala Art', 'Sound Healing', 'Janur Art'],
  },
  promo: {
    title: 'Mandala Calendar 2027: 10% off these workshops',
    body: 'The calendar comes with 10% off Mandala Art, Sound Healing and Janur Art workshops. Twelve hand-drawn ink mandalas as an A4 print-ready PDF.',
    cta: 'See the calendar',
  },
  announce: {
    lead: 'New:',
    text: 'Mandala Calendar 2027, launch price ₹199 until 31 Dec',
    cta: 'See it',
    until: '2027-01-01T00:00:00+05:30', // the bar stops when the launch price ends
  },
  images: {
    hero: {
      src: '/images/calendar-2027/topmate_cover_1_hero.png',
      width: 1280, height: 780,
      alt: 'Mandala Calendar 2027 cover: the January page with a hand-drawn ink mandala, shown in cream, navy and plum themes',
    },
    themes: {
      src: '/images/calendar-2027/topmate_cover_2_themes.png',
      width: 1280, height: 780,
      alt: 'The calendar in its five colour themes: Classic Cream & Gold, Royal Plum & Gold, Emerald & Gold, Midnight Navy & Gold, Blush & Maroon',
    },
    inside: {
      src: '/images/calendar-2027/topmate_cover_3_inside.png',
      width: 1280, height: 780,
      alt: 'The twelve hand-drawn ink mandalas, one for each month, beside a list of what is inside the calendar',
    },
    thumbnail: {
      src: '/images/calendar-2027/topmate_thumbnail.png',
      width: 600, height: 600,
      alt: 'Mandala Calendar 2027 by PraShree Arts: an ink mandala on a cream cover',
    },
  },
}

/** Every product, enabled or not, in display order. */
export const products = [moneyJournal, abundancePlanner, abundanceWallpapers2027, mandalaAffirmationCards, mandalaCalendar2027]
  .sort((a, b) => a.sortOrder - b.sortOrder)

/** Products that may be shown or sold right now. */
export function enabledProducts(list = products) {
  return list.filter((p) => p.enabled)
}

/** An enabled product by id, or null (disabled products are treated as absent). */
export function getProduct(id, list = products) {
  return list.find((p) => p.id === id && p.enabled) ?? null
}

/** Is a launch window still open at `now`? Products without one never are. */
export function isLaunchPrice(product, now = new Date()) {
  if (!product.launchEndsAt) return false
  return new Date(now).getTime() < new Date(product.launchEndsAt).getTime()
}

/**
 * The price to show at `now`, plus the struck-through regular price: during a
 * dated launch window (`launchPrice` + `launchEndsAt`), or for as long as an
 * optional `salePrice` is set. Products with neither show `price` alone.
 */
export function priceAt(product, now = new Date()) {
  if (isLaunchPrice(product, now)) {
    return { price: product.launchPrice, compareAt: product.price, isLaunch: true }
  }
  if (product.salePrice != null && product.salePrice < product.price) {
    return { price: product.salePrice, compareAt: product.price, isLaunch: false }
  }
  return { price: product.price, compareAt: null, isLaunch: false }
}

/** The enabled products named in `product.pairsWith`, in that order. */
export function pairedProducts(product, list = products) {
  return (product.pairsWith ?? []).map((id) => getProduct(id, list)).filter(Boolean)
}

/** Prefilled mailto for printed copies (calendar). */
export function printedCopiesMailto(product) {
  const subject = `Printed copies — ${product.name}`
  const body = `Hello Monica,\n\nI'd like printed copies of the ${product.name}.\n\nTheme:\nNumber of copies:\nDelivery city / PIN code:\n\nThank you.`
  return `mailto:${SHOP_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Which products get a small card on the workshop pages (/learn, /workshops),
 * in this order. Chosen separately from the shop order. A product is skipped
 * while it is disabled or has no `promo`; at most three are shown.
 */
export const workshopPromoIds = [
  '21-day-money-manifestation-journal',
  '2027-abundance-planner',
  'mandala-affirmation-cards',
]

/**
 * The workshop-page promo cards: the products in `ids` (in that order), or —
 * with `ids` null — every product in shop order; enabled, with a `promo`,
 * at most `max`.
 */
export function workshopPromos(list = products, max = 3, ids = workshopPromoIds) {
  const pool = ids ? ids.map((id) => getProduct(id, list)) : enabledProducts(list)
  return pool.filter((p) => p?.promo).slice(0, max)
}
