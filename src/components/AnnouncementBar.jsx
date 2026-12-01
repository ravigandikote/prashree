import { useEffect, useState, useSyncExternalStore } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X, ArrowRight } from 'lucide-react'
import { activeAnnouncements, announcement } from '../data/shop'

const DISMISS_KEY = 'prashree-announcement-dismissed'
const PICK_KEY = 'prashree-announcement-pick' // phones: which message this session shows
const VISITS_KEY = 'prashree-announcement-visits' // phones: alternates the pick per session

function useMedia(query) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** The lineup's dismiss key — a new lineup of messages shows again. */
const dismissKeyFor = (ids) => `${DISMISS_KEY}:${ids.join('+')}`

function wasDismissed(key) {
  try { return sessionStorage.getItem(key) === '1' } catch { return false }
}

/** Phones show one message per session; successive sessions alternate. */
function sessionPick() {
  try {
    const kept = sessionStorage.getItem(PICK_KEY)
    if (kept !== null) return Number(kept) || 0
    const visits = Number(localStorage.getItem(VISITS_KEY)) || 0
    localStorage.setItem(VISITS_KEY, String(visits + 1))
    sessionStorage.setItem(PICK_KEY, String(visits))
    return visits
  } catch {
    return 0
  }
}

function Message({ product, active }) {
  const { lead, text, short, cta } = product.announce
  return (
    <Link
      to={`/shop/${product.id}`}
      aria-hidden={!active}
      tabIndex={active ? undefined : -1}
      className={`[grid-area:1/1] block py-2.5 min-h-11 text-base leading-snug text-paper no-underline group transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${
        active ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
    >
      {/* phones: two fixed lines, so the bar's height doesn't change when the web font loads */}
      {short && (
        <span className="sm:hidden block">
          <span className="block whitespace-nowrap overflow-hidden text-ellipsis">
            {lead && <span className="mr-1.5">{lead}</span>}{short[0]}
          </span>
          <span className="block whitespace-nowrap overflow-hidden text-ellipsis">
            {short[1]}{' '}
            <ArrowRight size={16} aria-hidden="true" className="inline-block align-[-2px] mx-1" />
            <span className="underline underline-offset-4 decoration-paper/40 group-hover:decoration-paper">{cta}</span>
          </span>
        </span>
      )}
      <span className={short ? 'hidden sm:inline' : 'inline'}>
        {lead && <span className="mr-1.5">{lead}</span>}
        <span>{text}</span>{' '}
        <span className="whitespace-nowrap ml-1">
          <ArrowRight size={16} aria-hidden="true" className="inline-block align-[-2px] mr-1.5" />
          <span className="underline underline-offset-4 decoration-paper/40 group-hover:decoration-paper">{cta}</span>
        </span>
      </span>
    </Link>
  )
}

/**
 * Site-wide announcement strip above the navbar, driven by `announcement` in
 * src/data/shop.js and each product's `announce` copy. Ink background, paper
 * text, not sticky.
 *
 * Several messages cross-fade every `intervalMs` on tablet/desktop. They are
 * stacked in one grid cell, so the bar is always as tall as the tallest
 * message and never shifts the page. Hover or keyboard focus pauses;
 * prefers-reduced-motion shows the first message only; phones show one
 * message per session. A product's own message is left out on its page.
 * ✕ hides the bar for the browser session.
 */
export default function AnnouncementBar() {
  const { pathname } = useLocation()
  const all = activeAnnouncements()
  const ids = all.map((p) => p.id)
  const key = dismissKeyFor(ids)
  const [dismissed, setDismissed] = useState(() => (ids.length ? wasDismissed(key) : false))
  const [pick] = useState(sessionPick)
  const [tick, setTick] = useState(0)
  const [paused, setPaused] = useState(false)
  const phone = useMedia('(max-width: 639px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  const messages = all.filter((p) => pathname !== `/shop/${p.id}`)
  const rotates = messages.length > 1 && !phone && !reduced
  const interval = announcement.intervalMs ?? 5000

  useEffect(() => {
    if (!rotates || paused || dismissed) return undefined
    const id = setInterval(() => setTick((t) => t + 1), interval)
    return () => clearInterval(id)
  }, [rotates, paused, dismissed, interval])

  if (!messages.length || dismissed) return null

  const active = phone ? pick % messages.length : rotates ? tick % messages.length : 0
  const dismiss = () => {
    setDismissed(true)
    try { sessionStorage.setItem(key, '1') } catch { /* storage blocked */ }
  }

  return (
    <aside
      aria-label="Announcements from the shop"
      className="bg-ink text-paper"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false) }}
    >
      <div className="max-w-content mx-auto pl-4 sm:pl-6 lg:pl-8 pr-1 sm:pr-3 lg:pr-5 flex items-center gap-2">
        <div className="flex-1 min-w-0 grid">
          {messages.map((p, i) => <Message key={p.id} product={p} active={i === active} />)}
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="shrink-0 w-11 h-11 flex items-center justify-center bg-transparent border-0 text-paper/70 hover:text-paper cursor-pointer"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}
