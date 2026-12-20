import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} aria-label="VÉRVE ESTATES — home" className={cn('group flex items-baseline gap-2.5 leading-none', className)}>
      <span className="font-serif text-[1.7rem] font-medium tracking-[0.14em] text-bone">
        V<span className="text-champagne">É</span>RVE
      </span>
      <span className="hidden text-[0.58rem] font-semibold uppercase tracking-[0.42em] text-stone transition-colors duration-500 group-hover:text-bone sm:inline">
        Estates
      </span>
    </Link>
  )
}
