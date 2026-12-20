import { useRef } from 'react'
import { SplitText } from '../ui/SplitText'
import { FEATURES } from '../../data/site'
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap'
import { useReveal } from '../../hooks/useReveal'

/**
 * Editorial pinned section: on desktop the heading column is pinned by
 * ScrollTrigger while the four principles scroll past and light up in turn.
 */
export function WhyVerve() {
  const ref = useRef<HTMLElement>(null)
  const pinCol = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLOListElement>(null)
  useReveal(ref)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        gsap.timeline({
          scrollTrigger: {
            trigger: list.current,
            start: 'top 22%',
            end: 'bottom 70%',
            pin: pinCol.current,
            pinSpacing: false,
          },
        })
        const items = gsap.utils.toArray<HTMLElement>('.why-item', list.current)
        items.forEach((item) => {
          gsap.fromTo(
            item,
            { opacity: 0.22 },
            {
              opacity: 1,
              ease: 'none',
              scrollTrigger: { trigger: item, start: 'top 75%', end: 'top 45%', scrub: true },
            },
          )
          const line = item.querySelector('.why-line')
          if (line) gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: item, start: 'top 80%', end: 'top 45%', scrub: true } })
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="relative border-t border-line bg-ink-2 py-28 md:py-40" aria-labelledby="why-title">
      <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div ref={pinCol} className="lg:pr-10">
            <div className="mb-8 flex items-center gap-4" data-reveal="fade">
              <span className="font-serif text-sm italic text-stone">(04)</span>
              <span className="h-px w-10 bg-champagne/60" />
              <p className="eyebrow">Why VÉRVE</p>
            </div>
            <SplitText id="why-title" text={'A quieter kind\nof expertise.'} accent={['expertise.']} className="display text-[clamp(2.6rem,5vw,5rem)]" />
            <p className="mt-8 max-w-sm text-[0.95rem] leading-relaxed text-stone" data-reveal="up">
              Four principles have guided every introduction, viewing and negotiation since our first day.
            </p>
          </div>
        </div>

        <ol ref={list} className="lg:col-span-6 lg:col-start-7">
          {FEATURES.map((f, i) => (
            <li key={f.n} className="why-item relative py-12 first:pt-0 md:py-16">
              <div className="flex gap-8 md:gap-14" data-reveal="up" data-delay={String(i * 0.08)}>
                <span className="font-serif text-[clamp(3rem,6vw,5.5rem)] font-light leading-none text-champagne/90">{f.n}</span>
                <div className="pt-2">
                  <h3 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-light leading-tight">{f.title}</h3>
                  <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-stone">{f.text}</p>
                </div>
              </div>
              <span className="absolute inset-x-0 bottom-0 h-px bg-line" />
              <span className="why-line absolute inset-x-0 bottom-0 hidden h-px origin-left bg-champagne/70 lg:block" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
