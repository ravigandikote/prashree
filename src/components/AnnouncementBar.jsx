import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X, ArrowRight } from 'lucide-react'
import { activeAnnouncement } from '../data/shop'

const keyFor = (id) => `prashree-announcement-dismissed:${id}`

function wasDismissed(id) {
  try { return sessionStorage.getItem(keyFor(id)) === '1' } catch { return false }
}

/**
 * Site-wide announcement strip above the navbar, driven by `announcement` in
 * src/data/shop.js (which product, on/off) and that product's `announce`
 * copy. Ink background, paper text. Not sticky, so it scrolls away and never
 * shifts the sticky navbar; the dismissed state is read synchronously on
 * first render, so a dismissed bar never flashes. ✕ hides it for the browser
 * session. Hidden on the announced product's own page.
 */
export default function AnnouncementBar() {
  const { pathname } = useLocation()
  const product = activeAnnouncement()
  const [dismissed, setDismissed] = useState(() => (product ? wasDismissed(product.id) : false))

  const to = product && `/shop/${product.id}`
  if (!product || dismissed || pathname === to) return null

  const { lead, text, short, cta } = product.announce
  const dismiss = () => {
    setDismissed(true)
    try { sessionStorage.setItem(keyFor(product.id), '1') } catch { /* storage blocked */ }
  }

  return (
    <aside aria-label={`Announcement: ${product.name}`} className="bg-ink text-paper">
      <div className="max-w-content mx-auto pl-4 sm:pl-6 lg:pl-8 pr-1 sm:pr-3 lg:pr-5 flex items-center gap-2">
        <Link
          to={to}
          className="flex-1 min-w-0 py-2.5 min-h-11 text-base leading-snug text-paper no-underline group"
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
