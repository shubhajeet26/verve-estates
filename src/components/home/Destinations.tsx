import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Img } from '../ui/Img'
import { SplitText } from '../ui/SplitText'
import { ArrowIcon } from '../ui/ArrowIcon'
import { DESTINATIONS } from '../../data/site'
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap'
import { useReveal } from '../../hooks/useReveal'
import { pad2 } from '../../lib/format'

/**
 * Horizontal showcase. Desktop: section pins and the track translates with
 * vertical scroll (scrubbed, so scrolling stays natural). Mobile/tablet: a
 * native, swipeable scroll-snap row — no pinning on touch devices.
 */
export function Destinations() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const progress = useRef<HTMLSpanElement>(null)
  useReveal(ref)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const el = track.current!
        const distance = () => el.scrollWidth - window.innerWidth
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        })
        gsap.fromTo(progress.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, scrub: true } })
        // subtle inner-image parallax inside each panel, driven by the horizontal tween
        gsap.utils.toArray<HTMLElement>('.dest-img', el).forEach((img) => {
          gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement!, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-line bg-ink lg:h-screen" aria-labelledby="dest-title">
      <div className="flex h-full flex-col justify-center py-24 lg:py-0">
        <div className="container-luxe mb-12 flex items-end justify-between gap-8 lg:mb-14">
          <div>
            <div className="mb-6 flex items-center gap-4" data-reveal="fade">
              <span className="font-serif text-sm italic text-stone">(05)</span>
              <span className="h-px w-10 bg-champagne/60" />
              <p className="eyebrow">Global Destinations</p>
            </div>
            <SplitText id="dest-title" text="Where our clients live." accent={['live.']} className="display text-[clamp(2.4rem,5vw,4.8rem)]" />
          </div>
          <div className="hidden w-56 lg:block">
            <p className="eyebrow-muted mb-3">Scroll</p>
            <span className="block h-px w-full bg-line">
              <span ref={progress} className="block h-full origin-left bg-champagne" />
            </span>
          </div>
        </div>

        <div className="no-scrollbar overflow-x-auto lg:overflow-visible" style={{ scrollSnapType: 'x mandatory' }}>
          <div ref={track} className="flex w-max gap-5 px-[clamp(1.25rem,4vw,4rem)] will-change-transform lg:gap-8">
            {DESTINATIONS.map((d, i) => (
              <Link
                key={d.city}
                to={`/properties?q=${encodeURIComponent(d.city === 'Manhattan' ? 'New York' : d.city === 'Amalfi Coast' ? 'Amalfi' : d.city)}`}
                data-cursor="Explore"
                aria-label={`View residences in ${d.city}, ${d.region}`}
                className="group relative block h-[58vh] max-h-[620px] min-h-[380px] w-[78vw] shrink-0 overflow-hidden sm:w-[46vw] lg:h-[60vh] lg:w-[32vw]"
                style={{ scrollSnapAlign: 'start' }}
              >
                <div className="dest-img absolute -inset-x-[10%] inset-y-0">
                  <div className="h-full w-full transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-105">
                    <Img photo={d.image} alt={`${d.city}, ${d.region}`} ratio={0.75} sizes="(min-width:1024px) 34vw, 80vw" maxWidth={1440} />
                  </div>
                </div>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <span className="absolute left-6 top-6 font-serif text-sm italic text-bone/80">{pad2(i + 1)}</span>
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow-muted text-bone/70">{d.region}</p>
                    <p className="mt-2 font-serif text-[clamp(2rem,3vw,3rem)] font-light leading-none">{d.city}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-bone/40 text-bone transition-colors duration-500 group-hover:border-champagne group-hover:bg-champagne group-hover:text-ink">
                    <ArrowIcon diagonal />
                  </span>
                </div>
              </Link>
            ))}
            <div className="flex w-[70vw] shrink-0 flex-col justify-center sm:w-[40vw] lg:w-[24vw]" style={{ scrollSnapAlign: 'start' }}>
              <p className="font-serif text-3xl font-light leading-snug text-bone/90">
                Eighteen destinations. <span className="italic text-champagne">One standard.</span>
              </p>
              <Link to="/properties" className="group mt-8 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-bone">
                <span className="link-underline">Browse all residences</span>
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
