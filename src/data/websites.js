/**
 * /websites — PraShree Arts designs and develops websites for clients.
 * Edit the copy here; src/pages/Websites.jsx only lays it out.
 *
 * Every claim below is checkable: the stack points describe what this site
 * and the client sites actually run on. Add a client by adding an entry to
 * `clients` (image in public/images/websites/<id>-800/-1600.jpg).
 */

export const websitesContent = {
  meta: {
    title: 'Websites by PraShree Arts — Design & Development',
    description:
      'PraShree Arts designs and develops websites for makers and small businesses: fast, easy to edit, found on Google. See our work for Eco Cottage.',
  },
  hero: {
    eyebrow: 'Websites by PraShree Arts',
    title: 'Websites, made with the same care as the art',
    intro:
      'The studio behind this site also designs and develops websites for makers, small businesses and creative practices. A clear story, a calm design, and a foundation that stays quick and easy to run long after launch.',
  },
  stackIntro:
    'A website is only as good as what it is built on. We choose the stack for the job, not for fashion: fast for visitors, simple for you to update, and ready to grow.',
  stack: [
    {
      title: 'Fast on every phone',
      text: 'A modern React front end built with Vite and served as static files, so pages open quickly even on a patchy mobile connection.',
    },
    {
      title: 'Content you can edit',
      text: 'A Supabase database with a private admin area: update products, events, blog posts and photos yourself, without waiting on a developer.',
    },
    {
      title: 'Found on Google',
      text: 'Page titles and descriptions, link previews for WhatsApp and Instagram, structured data and a sitemap, set up from day one.',
    },
    {
      title: 'Designed for small screens first',
      text: 'Every page is checked at phone, tablet and desktop widths, with comfortable text sizes and buttons large enough to tap.',
    },
    {
      title: 'Open to everyone',
      text: 'Keyboard-friendly navigation, descriptive image text, readable contrast and calmer motion for visitors who ask for it.',
    },
    {
      title: 'Room to grow',
      text: 'Start with a few pages; add a shop, enquiry forms, workshop listings or a blog later on the same foundation.',
    },
  ],
  sharedStack:
    'This website and Eco Cottage run on the same foundation: a React and Vite front end with a Supabase back end.',
  process: [
    { step: 'Conversation', text: 'What you make, who it is for, and what the site needs to do for you.' },
    { step: 'Design', text: 'Structure, words and look, shaped around your brand and your photographs.' },
    { step: 'Build', text: 'Development on the right stack, with every page tested on real screen sizes.' },
    { step: 'Launch', text: 'Your domain connected, Google set up, and a walk-through of how to run it.' },
  ],
  enquiry: {
    title: 'Planning a website?',
    text: 'Tell us about your business and what you have in mind. We will reply with questions, ideas and the details you need to decide.',
    subject: 'Website project',
  },
}

export const clients = [
  {
    id: 'eco-cottage',
    name: 'Eco Cottage',
    url: 'https://www.ecocottage.in',
    domain: 'ecocottage.in',
    summary: 'Handmade and sustainable Indian craft: home décor, gifting and lifestyle products from artisan communities across India.',
    built: ['Online shop', 'Corporate gifting', 'Blog', 'Collaborations', 'Instagram link-up'],
    image: {
      base: '/images/websites/eco-cottage-home',
      width: 1600,
      height: 833,
      alt: 'The Eco Cottage home page: the headline "Handcrafted Stories. Made for Everyday Living." beside handmade lamps, candle holders and elephant figurines.',
    },
  },
]
