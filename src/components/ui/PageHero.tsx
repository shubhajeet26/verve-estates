import { useRef, type ReactNode } from 'react'
import { SplitText } from './SplitText'
import { useReveal } from '../../hooks/useReveal'
import { cn } from '../../lib/cn'

/** Typographic page header used by inner pages. */
export function PageHero({ eyebrow, title, accent, children, className }: { eyebrow: string; title: string; accent?: string[]; children?: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  return (
    <section ref={ref} className={cn('relative pt-40 pb-16 md:pt-52 md:pb-20', className)}>
      <div className="container-luxe">
        <div className="mb-8 flex items-center gap-4" data-reveal="fade">
          <span className="h-px w-10 bg-champagne/60" />
          <p className="eyebrow">{eyebrow}</p>
        </div>
        <SplitText as="h1" text={title} accent={accent} className="display max-w-[16ch] text-[clamp(3rem,8vw,8rem)]" />
        {children && (
          <div className="mt-10 max-w-xl text-base leading-relaxed text-stone md:text-lg" data-reveal="up" data-delay="0.2">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
