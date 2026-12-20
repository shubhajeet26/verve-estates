import { useRef } from 'react'
import { STATS } from '../../data/site'
import { useInView } from '../../hooks/useInView'
import { useCountUp } from '../../hooks/useCountUp'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { useReveal } from '../../hooks/useReveal'

function Stat({ value, prefix, suffix, label, decimals = 0, active, reduced }: (typeof STATS)[number] & { active: boolean; reduced: boolean; decimals?: number }) {
  const n = useCountUp(value, active, { decimals, reduced })
  const final = `${prefix}${value.toFixed(decimals)}${suffix}`
  return (
    <div className="relative border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0 first:lg:border-l-0 first:lg:pl-0">
      <p className="font-serif text-[clamp(3.4rem,6vw,6rem)] font-light leading-none text-bone" aria-label={final}>
        <span aria-hidden="true">
          {prefix && <span className="text-champagne">{prefix}</span>}
          {n.toFixed(decimals)}
          <span className="text-champagne">{suffix}</span>
        </span>
      </p>
      <p className="eyebrow-muted mt-5">{label}</p>
    </div>
  )
}

export function Stats() {
  const ref = useRef<HTMLElement>(null)
  const [gridRef, inView] = useInView<HTMLDivElement>({ once: true, threshold: 0.35 })
  const reduced = usePrefersReducedMotion()
  useReveal(ref)

  return (
    <section ref={ref} className="relative py-24 md:py-32" aria-label="VÉRVE in numbers">
      <div className="container-luxe">
        <p className="mb-14 max-w-xl font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] font-light leading-snug text-bone/85" data-reveal="up">
          Twelve years of quiet discipline, measured in homes found and <span className="italic text-champagne">trust kept.</span>
        </p>
        <div ref={gridRef} className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} active={inView} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  )
}
