import { cn } from '../../lib/cn'

/** Fine-line arrow that slides on hover of a `group` parent (double-arrow swap). */
export function ArrowIcon({ className, diagonal = false }: { className?: string; diagonal?: boolean }) {
  const path = diagonal ? 'M5 15 L15 5 M7 5 H15 V13' : 'M2 10 H17 M12 5 L17 10 L12 15'
  const out = diagonal ? 'group-hover:translate-x-[140%] group-hover:-translate-y-[140%]' : 'group-hover:translate-x-[140%]'
  const inn = diagonal ? '-translate-x-[140%] translate-y-[140%]' : '-translate-x-[140%]'
  return (
    <span className={cn('relative inline-block h-[1em] w-[1em] overflow-hidden', className)} aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" className={cn('absolute inset-0 h-full w-full transition-transform duration-500 ease-[var(--ease-luxe)]', out)}>
        <path d={path} />
      </svg>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" className={cn('absolute inset-0 h-full w-full transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:translate-x-0 group-hover:translate-y-0', inn)}>
        <path d={path} />
      </svg>
    </span>
  )
}
