import { useRef } from 'react'
import { Img } from '../ui/Img'
import { SplitText } from '../ui/SplitText'
import { ButtonLink } from '../ui/Button'
import { PHILOSOPHY_DETAIL_IMAGE, PHILOSOPHY_IMAGE } from '../../data/site'
import { useReveal } from '../../hooks/useReveal'

export function Philosophy() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} id="philosophy" className="relative overflow-hidden py-28 md:py-40 lg:py-52" aria-labelledby="philosophy-title">
      <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-8">
        {/* Large image — right on desktop */}
        <div className="relative lg:order-2 lg:col-span-6 lg:col-start-7">
          <div className="relative aspect-[4/5] overflow-hidden" data-reveal="mask">
            <div className="absolute inset-x-0 -inset-y-[12%]" data-parallax="6">
              <Img photo={PHILOSOPHY_IMAGE} ratio={0.8} alt="Dark modern residence lit from within at blue hour" sizes="(min-width:1024px) 50vw, 100vw" />
            </div>
          </div>
          <div className="absolute -bottom-10 -left-6 hidden w-[42%] overflow-hidden border-[10px] border-ink md:block lg:-left-24" data-reveal="mask">
            <div className="aspect-[3/4]">
              <Img photo={PHILOSOPHY_DETAIL_IMAGE} ratio={0.75} alt="Open-plan living room with timber wall and soft daylight" sizes="25vw" />
            </div>
          </div>
          <p className="absolute -right-2 top-10 hidden origin-top-right rotate-90 translate-x-full text-[0.62rem] uppercase tracking-[0.4em] text-stone lg:block">
            Obsidian House — Aspen
          </p>
        </div>

        {/* Text composition */}
        <div className="flex flex-col justify-center lg:order-1 lg:col-span-5">
          <div className="mb-8 flex items-center gap-4" data-reveal="fade">
            <span className="font-serif text-sm italic text-stone">(01)</span>
            <span className="h-px w-10 bg-champagne/60" />
            <p className="eyebrow">Our Philosophy</p>
          </div>
          <SplitText
            as="h2"
            id="philosophy-title"
            text={'Exceptional spaces.\nExtraordinary lives.'}
            accent={['Extraordinary']}
            className="display text-[clamp(2.7rem,5.4vw,5.4rem)]"
          />
          <p className="mt-10 max-w-md font-serif text-[1.45rem] font-light leading-snug text-bone/90" data-reveal="up">
            At VÉRVE ESTATES, we believe a home is more than a place to live. It is an expression of identity, aspiration, and individuality.
          </p>
          <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-stone" data-reveal="up" data-delay="0.1">
            We represent a deliberately small collection — residences chosen for the quality of their architecture, the integrity of their materials and the way they make people feel.
          </p>
          <div className="mt-12 flex items-center gap-10" data-reveal="up" data-delay="0.2">
            <ButtonLink to="/about" variant="outline">
              Our Story
            </ButtonLink>
            <div className="hidden sm:block">
              <p className="font-serif text-4xl font-light text-champagne">2014</p>
              <p className="eyebrow-muted mt-1">Established, New York</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
