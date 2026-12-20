import { useMemo } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SearchX } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { PropertyCard } from '../components/properties/PropertyCard'
import { PropertyFiltersBar } from '../components/properties/PropertyFiltersBar'
import { FinalCTA } from '../components/home/FinalCTA'
import { Button, ButtonLink } from '../components/ui/Button'
import { PROPERTIES } from '../data/properties'
import { filterProperties } from '../lib/filterProperties'
import { usePropertyFilters } from '../hooks/usePropertyFilters'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function PropertiesPage() {
  useDocumentTitle('Properties')
  const { filters, update, clear } = usePropertyFilters()
  const results = useMemo(() => filterProperties(PROPERTIES, filters), [filters])

  return (
    <>
      <PageHero eyebrow="The Collection" title={'Discover Exceptional\nResidences'} accent={['Residences']}>
        Explore a carefully curated collection of remarkable properties.
      </PageHero>

      <section className="container-luxe pb-28 md:pb-40" aria-label="Property listings">
        <PropertyFiltersBar filters={filters} update={update} clear={clear} resultCount={results.length} />

        <motion.ul layout className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20">
          <AnimatePresence mode="popLayout">
            {results.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 6) * 0.06 } }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.35 } }}
              >
                <PropertyCard property={p} ratio={4 / 5} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <AnimatePresence>
          {results.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-auto flex max-w-lg flex-col items-center py-20 text-center"
              role="status"
            >
              <SearchX className="h-10 w-10 text-champagne" strokeWidth={1} aria-hidden="true" />
              <h2 className="mt-8 font-serif text-4xl font-light">Nothing quite matches — yet.</h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                Many of our residences are shared privately and never listed online. Broaden your search, or tell us what you are looking for and we will search discreetly on your behalf.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button onClick={clear} variant="outline" arrow={false}>
                  Clear all filters
                </Button>
                <ButtonLink to="/contact" magnetic={false}>
                  Speak to an Advisor
                </ButtonLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <FinalCTA image="1600607688969-a5bfcd646154" />
    </>
  )
}
