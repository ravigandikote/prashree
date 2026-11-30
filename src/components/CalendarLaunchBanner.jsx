import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X, ArrowRight } from 'lucide-react'
import { mandalaCalendar2027 as cal, priceAt } from '../data/shop'
import { formatPrice } from '../lib/format'

const STORAGE_KEY = 'prashree-banner-calendar-2027'

function wasDismissed() {
  try { return localStorage.getItem(STORAGE_KEY) === 'dismissed' } catch { return false }
}

/**
 * Thin ink strip above the navbar while the calendar's launch price runs
 * (to 31 Dec 2026 23:59 IST). Not sticky, so it scrolls away and leaves the
 * navbar's sticky offsets alone. Hidden on /shop itself; ✕ remembers the
 * choice in localStorage.
 */
export default function CalendarLaunchBanner() {
  const { pathname } = useLocation()
  const [dismissed, setDismissed] = useState(wasDismissed)
  const { price, compareAt, isLaunch } = priceAt(cal)

  if (!isLaunch || dismissed || pathname.startsWith('/shop')) return null

  const dismiss = () => {
    setDismissed(true)
    try { localStorage.setItem(STORAGE_KEY, 'dismissed') } catch { /* private mode */ }
  }

  return (
    <aside aria-label="Mandala Calendar 2027 launch offer" className="bg-ink text-white">
      <div className="max-w-content mx-auto pl-4 sm:pl-6 lg:pl-8 pr-1 sm:pr-3 lg:pr-5 flex items-center gap-2">
        <Link
          to="/shop"
          className="flex-1 min-w-0 py-2.5 text-base leading-snug text-white no-underline group"
        >
          <span className="font-display text-[1.25rem] sm:text-h3 leading-tight whitespace-nowrap mr-3">{cal.name}</span>{' '}
          <span className="whitespace-nowrap">
            <span className="hidden sm:inline">launch price </span>{formatPrice(price)}
            {compareAt && <s className="ml-1.5 text-ash">{formatPrice(compareAt)}</s>}
            <span className="text-white/80"> · until 31 Dec</span>
            <ArrowRight size={15} aria-hidden="true" className="inline ml-2 sm:hidden" />
          </span>
          <span className="hidden sm:inline-flex whitespace-nowrap items-center gap-1 ml-3 underline underline-offset-4 decoration-white/40 group-hover:decoration-white">
            See it <ArrowRight size={15} aria-hidden="true" />
          </span>
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss the calendar offer"
          className="shrink-0 w-11 h-11 flex items-center justify-center bg-transparent border-0 text-white/70 hover:text-white cursor-pointer"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}
