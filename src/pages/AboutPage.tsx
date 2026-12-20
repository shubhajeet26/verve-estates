import { useRef } from 'react'
import { Img } from '../components/ui/Img'
import { SplitText } from '../components/ui/SplitText'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Accordion } from '../components/ui/Accordion'
import { Stats } from '../components/home/Stats'
import { FinalCTA } from '../components/home/FinalCTA'
import { TEAM, VALUES } from '../data/site'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const MILESTONES = [
  { year: '2014', text: 'Founded in New York as a two-person advisory for architecturally significant homes.' },
  { year: '2017', text: 'Opened in London and began representing residences across Europe.' },
  { year: '2020', text: 'Launched our private, invitation-only collection for off-market residences.' },
  { year: '2024', text: 'Passed $1B in represented property across eighteen destinations.' },
]

export default function AboutPage() {
  useDocumentTitle('About')
  const ref = useRef<HTMLDivElement>(null)
  const heroImg = useRef<HTMLDivElement>(null)
  const wideImg = useRef<HTMLDivElement>(null)
  useReveal(ref)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo(heroImg.current, { clipPath: 'inset(0% 18% 0% 18%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: heroImg.current, start: 'top 85%', end: 'top 15%', scrub: true } })
        gsap.fromTo(wideImg.current, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: wideImg.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <div ref={ref}>
      {/* Hero */}
      <section className="pt-40 pb-16 md:pt-52 md:pb-24" aria-labelledby="about-title">
        <div className="container-luxe">
          <div className="mb-8 flex items-center gap-4" data-reveal="fade">
            <span className="h-px w-10 bg-champagne/60" />
            <p className="eyebrow">About VÉRVE</p>
          </div>
          <SplitText as="h1" id="about-title" text={'Redefining the\nMeaning of Home.'} accent={['Home.']} className="display text-[clamp(3rem,9vw,9rem)]" />
        </div>
      </section>

      <div className="container-luxe">
        <div ref={heroImg} className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
          <div className="absolute inset-x-0 -inset-y-[10%]" data-parallax="5">
            <Img photo="1600607688969-a5bfcd646154" alt="Dark timber pavilion beneath a sweeping eucalyptus" priority />
          </div>
        </div>
      </div>

      {/* Story */}
      <section className="container-luxe grid gap-14 py-28 md:py-40 lg:grid-cols-12" aria-labelledby="story-title">
        <div className="lg:col-span-4">
          <p className="eyebrow" data-reveal="fade">
            (01) Our Story
          </p>
        </div>
        <div className="lg:col-span-8">
          <h2 id="story-title" className="font-serif text-[clamp(1.8rem,3.4vw,3.2rem)] font-light leading-[1.15] text-bone/95" data-reveal="up">
            VÉRVE began with a simple conviction: that the finest homes deserve to be represented with the same care that went into designing them.
          </h2>
          <div className="mt-12 grid gap-8 text-[1rem] leading-relaxed text-stone md:grid-cols-2">
            <p data-reveal="up">
              Founded in New York in 2014 by a former architectural journalist, we set out to build a different kind of agency — smaller, slower and far more selective. We would represent fewer homes, and know each of them intimately.
            </p>
            <p data-reveal="up" data-delay="0.1">
              Twelve years later we advise private clients, families and investors across eighteen destinations. The principle has not changed: every residence we present must be one we would be proud to call home ourselves.
            </p>
          </div>
        </div>
      </section>

      {/* Wide image */}
      <div className="relative h-[70svh] overflow-hidden">
        <div ref={wideImg} className="absolute inset-0">
          <Img photo="1600585154526-990dced4db0d" alt="Contemporary façade with vertical timber screens lit at night" />
        </div>
        <div className="absolute inset-0 bg-ink/30" />
      </div>

      {/* Philosophy + Mission/Vision */}
      <section className="container-luxe py-28 md:py-40" aria-labelledby="philo-title">
        <SectionHeader id="philo-title" index="(02)" eyebrow="Philosophy" title={'Architecture first.\nAlways.'} accent={['Always.']} description="We believe the quality of a home is inseparable from the quality of its design. Light, proportion, material and setting matter more than square footage — and they are what endure." />
        <div className="mt-20 grid gap-px bg-line md:grid-cols-2">
          {[
            { k: 'Mission', t: 'To connect discerning people with residences of genuine architectural merit — with discretion, candour and care at every step.' },
            { k: 'Vision', t: 'A world where exceptional homes are valued for the way they are made and the lives they make possible, not merely for their price.' },
          ].map((m, i) => (
            <div key={m.k} className="bg-ink p-8 md:p-14" data-reveal="up" data-delay={String(i * 0.1)}>
              <p className="eyebrow">{m.k}</p>
              <p className="mt-8 font-serif text-[clamp(1.6rem,2.4vw,2.2rem)] font-light leading-snug">{m.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-line bg-ink-2 py-28 md:py-40" aria-labelledby="values-title">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-8" data-reveal="fade">
              (03) Values
            </p>
            <SplitText id="values-title" text={'What we will\nnever compromise.'} accent={['never']} className="display text-[clamp(2.4rem,4.6vw,4.4rem)]" />
            <div className="mt-12 hidden aspect-[4/5] overflow-hidden lg:block" data-reveal="mask">
              <Img photo="1618221195710-dd6b41faaea6" alt="Serene living room with warm neutral palette" ratio={0.8} sizes="35vw" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal="up">
            <Accordion items={VALUES} />
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="container-luxe py-28 md:py-40" aria-labelledby="milestones-title">
        <p className="eyebrow mb-8" data-reveal="fade">
          (04) Milestones
        </p>
        <h2 id="milestones-title" className="sr-only">
          Milestones
        </h2>
        <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((m, i) => (
            <li key={m.year} className="bg-ink p-8" data-reveal="up" data-delay={String(i * 0.08)}>
              <p className="font-serif text-6xl font-light text-champagne">{m.year}</p>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-stone">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Stats />

      {/* Team */}
      <section className="border-t border-line py-28 md:py-40" aria-labelledby="team-title">
        <div className="container-luxe">
          <SectionHeader
            id="team-title"
            index="(05)"
            eyebrow="The Team"
            title={'People who know\nthe difference.'}
            accent={['difference.']}
            description={
              <>
                A small team of advisors, curators and negotiators across four cities.
                <span className="mt-3 block text-xs text-stone/80">Demonstration content — these team profiles are fictional.</span>
              </>
            }
          />
          <ul className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((t, i) => (
              <li key={t.name} className="group" data-reveal="up" data-delay={String(i * 0.08)}>
                <div className="relative aspect-[3/4] overflow-hidden bg-card">
                  <div className="h-full w-full grayscale transition-all duration-[1200ms] ease-[var(--ease-luxe)] group-hover:scale-105 group-hover:grayscale-0">
                    <Img photo={t.photo} alt={`Portrait representing ${t.name} (demonstration)`} ratio={0.75} sizes="(min-width:1024px) 25vw, 50vw" maxWidth={1080} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <p className="absolute bottom-4 left-4 text-[0.6rem] uppercase tracking-[0.25em] text-bone/80">{t.based}</p>
                </div>
                <p className="mt-6 font-serif text-2xl font-light">{t.name}</p>
                <p className="mt-1 text-[0.68rem] uppercase tracking-[0.2em] text-champagne">{t.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-stone">{t.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCTA image="1613977257363-707ba9348227" />
    </div>
  )
}
