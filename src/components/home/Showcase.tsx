import { useRef } from 'react'
import { Img } from '../ui/Img'
import { SplitText } from '../ui/SplitText'
import { SHOWCASE_IMAGE } from '../../data/site'
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap'
import { useReveal } from '../../hooks/useReveal'

/**
 * Full-bleed showcase: the frame opens from an inset clip to full width while
 * the photograph scales down and drifts (scrubbed to scroll, never hijacked).
 */
export function Showcase() {
  const ref = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLDivElement>(null)
  useReveal(ref)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'center center', scrub: 0.6 },
        })
        tl.fromTo(frame.current, { clipPath: 'inset(14% 12% 14% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0)
        tl.fromTo(image.current, { scale: 1.35 }, { scale: 1.05, ease: 'none' }, 0)
        gsap.to(image.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'center center', end: 'bottom top', scrub: true },
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="relative h-[110svh] min-h-[640px] overflow-hidden" aria-labelledby="showcase-title">
      <div ref={frame} className="absolute inset-0 overflow-hidden will-change-[clip-path]">
        <div ref={image} className="absolute inset-0 will-change-transform">
          <Img photo={SHOWCASE_IMAGE} alt="Black-clad contemporary house with glowing vertical windows at twilight" quality={75} />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/40" />
        <div aria-hidden="true" className="grain absolute inset-0 overflow-hidden" />
      </div>

      <div className="container-luxe relative z-10 flex h-full flex-col justify-end pb-20 md:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-8" data-reveal="fade">
              (03) — The Signature Series
            </p>
            <SplitText id="showcase-title" text={'Architecture that\nmoves you.'} accent={['moves', 'you.']} className="display text-[clamp(3rem,8.5vw,8.5rem)]" />
          </div>
          <div className="lg:col-span-3 lg:col-start-10" data-reveal="up" data-delay="0.3">
            <p className="text-base leading-relaxed text-bone/80">Discover residences where design meets distinction.</p>
            <p className="mt-6 border-t border-line pt-4 text-[0.65rem] uppercase tracking-[0.3em] text-stone">Obsidian House · Aspen, Colorado</p>
          </div>
        </div>
      </div>
    </section>
  )
}
