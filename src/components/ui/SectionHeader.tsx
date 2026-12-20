import type { ReactNode } from 'react'
import { SplitText } from './SplitText'
import { cn } from '../../lib/cn'

interface Props {
  eyebrow: string
  title: string
  accent?: string[]
  description?: ReactNode
  index?: string
  className?: string
  align?: 'left' | 'split'
  id?: string
}

export function SectionHeader({ eyebrow, title, accent, description, index, className, align = 'split', id }: Props) {
  return (
    <header className={cn('grid gap-8', align === 'split' && 'lg:grid-cols-12 lg:items-end', className)}>
      <div className={cn(align === 'split' && 'lg:col-span-7')}>
        <div className="mb-6 flex items-center gap-4" data-reveal="fade">
          {index && <span className="font-serif text-sm italic text-stone">{index}</span>}
          <span className="h-px w-10 bg-champagne/60" />
          <p className="eyebrow">{eyebrow}</p>
        </div>
        <SplitText id={id} text={title} accent={accent} className="display text-[clamp(2.6rem,6vw,5.6rem)]" />
      </div>
      {description && (
        <div className={cn('max-w-md text-[0.98rem] leading-relaxed text-stone', align === 'split' && 'lg:col-span-4 lg:col-start-9 lg:pb-3')} data-reveal="up">
          {description}
        </div>
      )}
    </header>
  )
}
