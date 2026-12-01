import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X, ArrowRight, Pause, Play } from 'lucide-react'
import { activeAnnouncements, announcement } from '../data/announcements'
import { externalLinkProps } from '../data/shop'

const DISMISS_KEY = 'prashree-announcement-dismissed'

/** The lineup's dismiss key — a changed lineup of messages shows again. */
const dismissKeyFor = (ids) => `${DISMISS_KEY}:${ids.join('+')}`

function wasDismissed(key) {
  try { return sessionStorage.getItem(key) === '1' } catch { return false }
}

/** One message: an internal link, an outside link (new tab) or plain text. */
function Item({ message, copy }) {
  const { lead, text, cta, to, href } = message
  const tab = copy ? { tabIndex: -1 } : {}
  const cls = 'inline-flex items-center min-h-11 whitespace-nowrap text-base text-paper no-underline group/item'
  const body = (
    <>
      {lead && <span className="mr-1.5 font-medium">{lead}</span>}
      <span>{text}</span>
      {cta && (to || href) && (
        <>
          <ArrowRight size={16} aria-hidden="true" className="mx-1.5 shrink-0" />
          <span className="underline underline-offset-4 decoration-paper/40 group-hover/item:decoration-paper">{cta}</span>
        </>
      )}
    </>
  )
  return (
    <li className="flex items-center shrink-0">
      {to ? (
        <Link to={to} className={cls} {...tab}>{body}</Link>
      ) : href ? (
        <a href={href} {...externalLinkProps} className={cls} {...tab}>
          {body}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <span className={cls}>{body}</span>
      )}
      <span aria-hidden="true" className="px-6 text-paper/40">✦</span>
    </li>
  )
}

/**
 * Header ticker above the navbar on every public page: products, upcoming
 * workshops and news from src/data/announcements.js, scrolling right to
 * left in one line (fixed 44 px height, so nothing below ever shifts).
 *
 * The track holds the messages twice and slides by exactly one copy, so the
 * loop is seamless; its duration comes from the measured width, so the
 * speed stays the same however many messages there are. Hover, keyboard
 * focus or the pause button stops it. prefers-reduced-motion: no movement,
 * one copy, scrollable by hand. A product's own message is left out on its
 * page. ✕ hides the bar for the browser session.
 */
export default function AnnouncementBar() {
  const { pathname } = useLocation()
  const all = activeAnnouncements()
  const key = dismissKeyFor(all.map((m) => m.id))
  const [dismissed, setDismissed] = useState(() => (all.length ? wasDismissed(key) : false))
  const [paused, setPaused] = useState(false)
  const copyRef = useRef(null)
  const trackRef = useRef(null)

  const messages = all.filter((m) => m.to !== pathname)
  const moving = messages.length > 1

  // duration = one copy's width ÷ speed; re-measured when fonts load or the copy changes
  useLayoutEffect(() => {
    const copy = copyRef.current
    const track = trackRef.current
    if (!copy || !track || !moving) return undefined
    const speed = announcement.speed || 60
    const set = () => { track.style.animationDuration = `${Math.max(copy.offsetWidth / speed, 8)}s` }
    set()
    const ro = new ResizeObserver(set)
    ro.observe(copy)
    return () => ro.disconnect()
  }, [moving, messages.length, dismissed])

  if (!messages.length || dismissed) return null

  const dismiss = () => {
    setDismissed(true)
    try { sessionStorage.setItem(key, '1') } catch { /* storage blocked */ }
  }

  return (
    <aside aria-label="Announcements" className="bg-ink text-paper">
      <div className="max-w-content mx-auto pl-4 sm:pl-6 lg:pl-8 pr-1 sm:pr-3 lg:pr-5 flex items-center gap-1 h-11">
        <div
          className={`group/track flex-1 min-w-0 h-full overflow-hidden ${
            moving
              ? 'motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,#000_1.5rem,#000_calc(100%-1.5rem),transparent)] motion-reduce:[mask-image:none]'
              : ''
          }`}
        >
          <div
            ref={trackRef}
            className={`flex w-max h-full ${
              moving
                ? 'animate-ticker motion-reduce:animate-none group-hover/track:[animation-play-state:paused] group-focus-within/track:[animation-play-state:paused]'
                : ''
            }`}
            style={paused ? { animationPlayState: 'paused' } : undefined}
          >
            <ul ref={copyRef} className="flex shrink-0 items-center list-none m-0 p-0">
              {messages.map((m) => <Item key={m.id} message={m} />)}
            </ul>
            {moving && (
              <ul aria-hidden="true" className="flex shrink-0 items-center list-none m-0 p-0 motion-reduce:hidden">
                {messages.map((m) => <Item key={m.id} message={m} copy />)}
              </ul>
            )}
          </div>
        </div>
        {moving && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play announcements' : 'Pause announcements'}
            className="shrink-0 w-11 h-11 flex items-center justify-center bg-transparent border-0 text-paper/70 hover:text-paper cursor-pointer motion-reduce:hidden"
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        )}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcements"
          className="shrink-0 w-11 h-11 flex items-center justify-center bg-transparent border-0 text-paper/70 hover:text-paper cursor-pointer"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}
