import { useRef } from 'react'
import { Img } from '../ui/Img'
import { SplitText } from '../ui/SplitText'
import { ButtonLink } from '../ui/Button'
import { CTA_IMAGE } from '../../data/site'
import { useReveal } from '../../hooks/useReveal'

export function FinalCTA({ image = CTA_IMAGE }: { image?: string }) {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} className="relative flex min-h-[92svh] items-center overflow-hidden py-32" aria-labelledby="cta-title">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 -inset-y-[15%]" data-parallax="8">
          <Img photo={image} alt="" aria-hidden="true" quality={70} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-ink/70" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(16,16,15,0.85)_75%)]" />

      <div className="container-luxe relative z-10 text-center">
        <p className="eyebrow mb-10" data-reveal="fade">
          A Private Conversation
        </p>
        <SplitText id="cta-title" text={'Your Next Chapter\nBegins Here.'} accent={['Begins', 'Here.']} className="display mx-auto text-[clamp(3rem,8vw,8rem)]" />
        <p className="mx-auto mt-10 max-w-lg text-base leading-relaxed text-bone/80 md:text-lg" data-reveal="up">
          Let us help you discover a residence that reflects your vision of exceptional living.
        </p>
        <div className="mt-12 flex justify-center" data-reveal="up" data-delay="0.15">
          <ButtonLink to="/contact" size="lg">
            Arrange a Private Consultation
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
