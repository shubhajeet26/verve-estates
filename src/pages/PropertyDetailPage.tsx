import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { Check, ChevronLeft, Link2, Sparkles } from 'lucide-react'
import { Img } from '../components/ui/Img'
import { SplitText } from '../components/ui/SplitText'
import { Gallery } from '../components/properties/Gallery'
import { PropertyCard } from '../components/properties/PropertyCard'
import { PropertySpecs } from '../components/properties/PropertySpecs'
import { InquiryForm } from '../components/forms/InquiryForm'
import { MapPlaceholder } from '../components/ui/MapPlaceholder'
import { Button } from '../components/ui/Button'
import NotFoundPage from './NotFoundPage'
import { getPropertyBySlug, getSimilarProperties } from '../data/properties'
import { formatNumber, formatPrice } from '../lib/format'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

const ease = [0.22, 1, 0.36, 1] as const

export default function PropertyDetailPage() {
  const { slug } = useParams()
  const property = getPropertyBySlug(slug)
  if (!property) return <NotFoundPage title="Residence not found" message="This residence may have been sold privately or is no longer listed." />
  return <PropertyDetail key={property.slug} slug={property.slug} />
}

function PropertyDetail({ slug }: { slug: string }) {
  const property = getPropertyBySlug(slug)!
  useDocumentTitle(property.name)
  const ref = useRef<HTMLDivElement>(null)
  const heroImg = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const [copied, setCopied] = useState(false)
  useReveal(ref, [slug])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.to(heroImg.current, { yPercent: 15, ease: 'none', scrollTrigger: { trigger: heroImg.current, start: 'top top', end: 'bottom top', scrub: true } })
      })
      return () => mm.revert()
    },
    { scope: ref, dependencies: [slug] },
  )

  const similar = getSimilarProperties(property)
  const allImages = [property.cover, ...property.gallery]

  const scrollToEnquiry = () => document.getElementById('enquire')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const facts = [
    { k: 'Type', v: property.typeLabel },
    { k: 'Interior', v: `${formatNumber(property.area)} sq ft` },
    { k: 'Completed', v: property.yearBuilt },
    { k: 'Status', v: 'Available' },
  ]

  return (
    <div ref={ref}>
      {/* Cinematic hero */}
      <section className="relative h-[92svh] min-h-[600px] overflow-hidden" aria-labelledby="property-title">
        <div ref={heroImg} className="absolute inset-0">
          <motion.div className="absolute inset-0" initial={reduced ? false : { scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease }}>
            <Img photo={property.cover.id} alt={property.cover.alt} priority quality={78} />
          </motion.div>
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/50" />
        <div className="container-luxe relative z-10 flex h-full flex-col justify-end pb-14 md:pb-20">
          <Link to="/properties" className="group mb-auto mt-32 inline-flex w-fit items-center gap-2 text-[0.68rem] uppercase tracking-[0.24em] text-bone/70 hover:text-bone md:mt-36">
            <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" /> All residences
          </Link>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow mb-6" data-reveal="fade">
                {property.typeLabel} · {property.location}
              </p>
              <SplitText as="h1" id="property-title" text={property.name} className="display text-[clamp(3rem,8vw,8rem)]" />
              <p className="mt-6 max-w-xl font-serif text-xl font-light italic text-bone/85 md:text-2xl" data-reveal="up">
                {property.tagline}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right" data-reveal="up" data-delay="0.2">
              <p className="eyebrow-muted">Guide price</p>
              <p className="mt-2 font-serif text-4xl font-light md:text-5xl">{formatPrice(property.price)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Body with sticky panel */}
      <section className="container-luxe grid gap-16 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-24 lg:col-span-7 md:space-y-32">
          <article aria-labelledby="about-res">
            <p id="about-res" className="eyebrow mb-8" data-reveal="fade">
              The Residence
            </p>
            {property.description.map((para, i) => (
              <p key={i} className={i === 0 ? 'font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] font-light leading-snug text-bone/90' : 'mt-8 text-[1rem] leading-relaxed text-stone'} data-reveal="up">
                {para}
              </p>
            ))}
          </article>

          <div aria-labelledby="highlights-title">
            <h2 id="highlights-title" className="eyebrow mb-8" data-reveal="fade">
              Highlights
            </h2>
            <ul className="divide-y divide-line border-y border-line">
              {property.highlights.map((h, i) => (
                <li key={h} className="flex items-baseline gap-6 py-5" data-reveal="up" data-delay={String(i * 0.06)}>
                  <span className="font-serif text-sm italic text-champagne">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-serif text-2xl font-light">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div aria-labelledby="gallery-title">
            <div className="mb-8 flex items-end justify-between" data-reveal="fade">
              <h2 id="gallery-title" className="eyebrow">
                Gallery
              </h2>
              <p className="text-xs text-stone">{allImages.length} images · select to enlarge</p>
            </div>
            <Gallery images={allImages} title={property.name} />
          </div>

          <div aria-labelledby="amenities-title">
            <h2 id="amenities-title" className="eyebrow mb-8" data-reveal="fade">
              Amenities
            </h2>
            <ul className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4" data-reveal="up">
              {property.amenities.map((a) => (
                <li key={a} className="flex items-center gap-3 bg-ink p-5 text-sm text-bone/85">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-champagne" strokeWidth={1.4} aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div aria-labelledby="location-title">
            <h2 id="location-title" className="eyebrow mb-8" data-reveal="fade">
              Location
            </h2>
            <div className="grid gap-8 md:grid-cols-5">
              <MapPlaceholder className="aspect-[4/3] md:col-span-3" label={property.city} sublabel={property.country} />
              <div className="md:col-span-2" data-reveal="up">
                <p className="font-serif text-2xl font-light leading-snug">{property.location}</p>
                <p className="mt-4 text-sm leading-relaxed text-stone">{property.locationNotes}</p>
                <p className="mt-6 text-xs text-stone/70">Exact address shared with qualified clients after an introductory conversation.</p>
              </div>
            </div>
          </div>

          <div id="enquire" className="scroll-mt-28" aria-labelledby="enquire-title">
            <p className="eyebrow mb-6" data-reveal="fade">
              Private Viewing
            </p>
            <SplitText id="enquire-title" text={`Enquire about\n${property.name}`} className="display mb-12 text-[clamp(2.2rem,4.5vw,4rem)]" />
            <InquiryForm propertyName={property.name} submitLabel="Request a Viewing" />
          </div>
        </div>

        {/* Sticky information panel */}
        <aside className="lg:col-span-4 lg:col-start-9" aria-label="Property summary">
          <div className="lg:sticky lg:top-28">
            <div className="border border-line bg-ink-2 p-7 xl:p-9" data-reveal="up">
              <p className="eyebrow-muted">{property.category}</p>
              <p className="mt-3 font-serif text-3xl font-light leading-tight">{property.name}</p>
              <p className="mt-1 text-sm text-stone">{property.location}</p>
              <div className="hairline my-6" />
              <p className="eyebrow-muted">Guide price</p>
              <p className="mt-2 font-serif text-4xl font-light text-champagne-soft">{formatPrice(property.price)}</p>
              <PropertySpecs property={property} className="mt-6" />
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 text-sm">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt className="text-[0.62rem] uppercase tracking-[0.22em] text-stone">{f.k}</dt>
                    <dd className="mt-1 text-bone/90">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-7 flex flex-col gap-3">
                <Button onClick={scrollToEnquiry} className="w-full">
                  Request a Viewing
                </Button>
                <button type="button" onClick={copyLink} className="flex h-12 items-center justify-center gap-2 border border-line text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-bone/80 transition-colors hover:border-line-strong hover:text-bone" aria-live="polite">
                  {copied ? <Check className="h-4 w-4 text-champagne" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
                  {copied ? 'Link copied' : 'Copy link to share'}
                </button>
              </div>
            </div>
            <p className="mt-5 px-1 text-xs leading-relaxed text-stone/80">Sample listing for demonstration. Details are illustrative and not an offer.</p>
          </div>
        </aside>
      </section>

      {/* Similar properties */}
      <section className="border-t border-line bg-ink-2 py-24 md:py-32" aria-labelledby="similar-title">
        <div className="container-luxe">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SplitText id="similar-title" text="You may also consider" accent={['consider']} className="display text-[clamp(2.2rem,4.5vw,4rem)]" />
            <Link to="/properties" className="link-underline text-[0.7rem] font-semibold uppercase tracking-[0.22em]" data-reveal="fade">
              View all residences
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p, i) => (
              <div key={p.slug} data-reveal="up" data-delay={String(i * 0.1)}>
                <PropertyCard property={p} ratio={4 / 5} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
