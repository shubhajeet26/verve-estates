import { useRef } from 'react'
import { Quote } from 'lucide-react'
import { SectionHeader } from '../ui/SectionHeader'
import { TESTIMONIALS } from '../../data/site'
import { useReveal } from '../../hooks/useReveal'

export function Testimonials() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} className="relative border-t border-line bg-ink-2 py-28 md:py-40" aria-labelledby="testimonials-title">
      <div className="container-luxe">
        <SectionHeader
          id="testimonials-title"
          index="(07)"
          eyebrow="Client Reflections"
          title={'Words That Speak\nof Trust'}
          accent={['Trust']}
          description={
            <>
              In their own words — a few reflections from clients we have had the privilege to guide.
              <span className="mt-3 block text-xs text-stone/80">Illustrative sample testimonials for demonstration purposes.</span>
            </>
          }
        />

        <div className="mt-20 grid gap-px bg-line md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure key={t.name} className="group flex flex-col justify-between bg-ink-2 p-8 transition-colors duration-700 hover:bg-card md:p-10 lg:p-12" data-reveal="up" data-delay={String(i * 0.12)}>
              <div>
                <Quote className="h-6 w-6 text-champagne/80 transition-transform duration-700 group-hover:-translate-y-1" strokeWidth={1.2} aria-hidden="true" />
                <blockquote className="mt-8 font-serif text-[1.55rem] font-light leading-snug text-bone/90">“{t.quote}”</blockquote>
              </div>
              <figcaption className="mt-12 min-h-[5.5rem] border-t border-line pt-6">
                <p className="text-sm font-medium text-bone">{t.name}</p>
                <p className="mt-1 text-[0.7rem] uppercase tracking-[0.2em] text-stone">
                  {t.property} · {t.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
