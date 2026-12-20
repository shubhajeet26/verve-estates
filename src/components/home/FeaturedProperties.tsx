import { useRef } from 'react'
import { SectionHeader } from '../ui/SectionHeader'
import { ButtonLink } from '../ui/Button'
import { PropertyCard } from '../properties/PropertyCard'
import { FEATURED_PROPERTIES, PROPERTIES } from '../../data/properties'

const DESTINATION_COUNT = new Set(PROPERTIES.map((p) => p.city)).size
import { useReveal } from '../../hooks/useReveal'
import { cn } from '../../lib/cn'

/** Staggered editorial grid — offsets alternate on desktop for a magazine rhythm. */
export function FeaturedProperties() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} className="relative border-t border-line py-28 md:py-40" aria-labelledby="featured-title">
      <div className="container-luxe">
        <SectionHeader
          id="featured-title"
          index="(02)"
          eyebrow="Featured Collection"
          title={'Residences Worth\nDiscovering'}
          accent={['Discovering']}
          description="A curated selection of remarkable properties from around the world."
        />

        <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-28 lg:gap-x-[8vw] lg:gap-y-10 lg:px-[5vw]">
          {FEATURED_PROPERTIES.map((p, i) => (
            <div key={p.slug} data-reveal="up" data-delay={String((i % 2) * 0.12)} className={cn(i % 2 === 1 && 'md:mt-40')}>
              <PropertyCard property={p} index={i} ratio={4 / 5} sizes="(min-width:768px) 45vw, 100vw" />
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center gap-6 text-center lg:mt-28" data-reveal="up">
          <p className="max-w-sm text-sm text-stone">{PROPERTIES.length} residences across {DESTINATION_COUNT} destinations — and more shared privately on request.</p>
          <ButtonLink to="/properties" variant="outline" size="lg">
            View All Properties
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
