import { MapPin } from 'lucide-react'
import { cn } from '../../lib/cn'

/**
 * Stylised, non-geographic map illustration. Used instead of a live map so no
 * real address is implied and no third-party credentials are required.
 */
export function MapPlaceholder({ label, sublabel, className }: { label: string; sublabel?: string; className?: string }) {
  return (
    <figure className={cn('relative overflow-hidden border border-line bg-ink-2', className)}>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(245,241,233,0.05)" strokeWidth="1" />
          </pattern>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C9AD7A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#C9AD7A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="500" fill="url(#grid)" />
        <path d="M-20 360 C 160 300, 260 420, 420 340 S 700 260, 840 300" fill="none" stroke="rgba(120,150,170,0.22)" strokeWidth="38" />
        <g stroke="rgba(245,241,233,0.1)" strokeWidth="2" fill="none">
          <path d="M0 120 L800 80" />
          <path d="M0 230 L800 200" />
          <path d="M120 0 L180 500" />
          <path d="M300 0 L340 500" />
          <path d="M520 0 L500 500" />
          <path d="M660 0 L700 500" />
        </g>
        <g stroke="rgba(245,241,233,0.05)" strokeWidth="1" fill="none">
          {Array.from({ length: 14 }).map((_, i) => (
            <path key={i} d={`M${i * 60} 0 L${i * 60 + 40} 500`} />
          ))}
        </g>
        <circle cx="400" cy="250" r="160" fill="url(#glow)" />
        <circle cx="400" cy="250" r="60" fill="none" stroke="rgba(201,173,122,0.35)" strokeDasharray="3 6" />
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
        <span className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-champagne/60" />
        <MapPin className="h-9 w-9 text-champagne" strokeWidth={1.3} aria-hidden="true" />
      </div>
      <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-serif text-2xl font-light">{label}</p>
          {sublabel && <p className="mt-1 text-xs text-stone">{sublabel}</p>}
        </div>
        <p className="text-[0.6rem] uppercase tracking-[0.25em] text-stone/70">Illustrative map</p>
      </figcaption>
    </figure>
  )
}
