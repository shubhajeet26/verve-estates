import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { SelectField } from '../ui/SelectField'
import { CATEGORIES, PROPERTIES } from '../../data/properties'
import { countActive, type PropertyFilters } from '../../lib/filterProperties'
import { formatPriceShort } from '../../lib/format'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import type { PropertyCategory, SortOption } from '../../types'
import { cn } from '../../lib/cn'

const PRICE_STEPS = [2_000_000, 3_000_000, 4_000_000, 5_000_000, 6_000_000, 8_000_000, 10_000_000]
const BEDS = [null, 2, 3, 4, 5, 6]
const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest listings' },
  { value: 'price-asc', label: 'Price — low to high' },
  { value: 'price-desc', label: 'Price — high to low' },
]

const categoryCount = (c: PropertyCategory) => PROPERTIES.filter((p) => p.category === c).length

interface Props {
  filters: PropertyFilters
  update: (patch: Partial<PropertyFilters>) => void
  clear: () => void
  resultCount: number
}

export function PropertyFiltersBar({ filters, update, clear, resultCount }: Props) {
  const desktop = useMediaQuery('(min-width: 1024px)')
  const [open, setOpen] = useState(false)
  const active = countActive(filters)
  const showAdvanced = desktop || open

  const priceOptions = (kind: 'min' | 'max') => [
    { value: '', label: kind === 'min' ? 'No minimum' : 'No maximum' },
    ...PRICE_STEPS.filter((v) => (kind === 'min' ? filters.max === null || v < filters.max : filters.min === null || v > filters.min)).map((v) => ({
      value: String(v),
      label: formatPriceShort(v),
    })),
  ]

  return (
    <div className="border-y border-line">
      {/* Row 1: search + categories */}
      <div className="flex flex-col gap-6 py-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative w-full xl:max-w-sm">
          <label htmlFor="search-location" className="sr-only">
            Search by location
          </label>
          <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" aria-hidden="true" />
          <input
            id="search-location"
            type="search"
            value={filters.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Search by city, region or country"
            className="h-12 w-full border-b border-line-strong bg-transparent pl-8 pr-8 text-sm text-bone placeholder:text-stone/70 transition-colors focus:border-champagne focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {filters.q && (
            <button type="button" onClick={() => update({ q: '' })} aria-label="Clear search" className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-stone hover:text-bone">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div role="group" aria-label="Property type" className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
          {(['', ...CATEGORIES] as Array<PropertyCategory | ''>).map((c) => {
            const selected = filters.type === c
            return (
              <button
                key={c || 'all'}
                type="button"
                aria-pressed={selected}
                onClick={() => update({ type: c })}
                className={cn(
                  'relative shrink-0 border px-4 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500',
                  selected ? 'border-bone text-ink' : 'border-line text-bone/75 hover:border-line-strong hover:text-bone',
                )}
              >
                {selected && <motion.span layoutId="type-pill" className="absolute inset-0 bg-bone" transition={{ type: 'spring', stiffness: 400, damping: 35 }} />}
                <span className="relative">
                  {c || 'All'} <span className={cn('ml-1', selected ? 'text-ink/60' : 'text-stone')}>{c ? categoryCount(c) : PROPERTIES.length}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {!desktop && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="advanced-filters"
          className="flex w-full items-center justify-between border-t border-line py-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em]"
        >
          <span className="flex items-center gap-3">
            <SlidersHorizontal className="h-4 w-4 text-champagne" aria-hidden="true" />
            Price, bedrooms &amp; sort
          </span>
          <span className="text-stone">{open ? 'Hide' : 'Show'}</span>
        </button>
      )}

      {/* Row 2: price, beds, sort */}
      <AnimatePresence initial={false}>
        {showAdvanced && (
          <motion.div
            id="advanced-filters"
            key="adv"
            initial={desktop ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line py-6 lg:grid-cols-[1fr_1fr_auto_1fr] lg:items-end lg:gap-10">
              <SelectField label="Min price" value={filters.min?.toString() ?? ''} onChange={(v) => update({ min: v ? Number(v) : null })} options={priceOptions('min')} />
              <SelectField label="Max price" value={filters.max?.toString() ?? ''} onChange={(v) => update({ max: v ? Number(v) : null })} options={priceOptions('max')} />
              <div className="col-span-2 lg:col-span-1">
                <p className="eyebrow-muted mb-3 text-[0.6rem]" id="beds-label">
                  Bedrooms
                </p>
                <div role="group" aria-labelledby="beds-label" className="flex">
                  {BEDS.map((b) => (
                    <button
                      key={String(b)}
                      type="button"
                      aria-pressed={filters.beds === b}
                      onClick={() => update({ beds: b })}
                      className={cn(
                        '-ml-px h-10 min-w-11 border px-3 text-xs transition-colors first:ml-0',
                        filters.beds === b ? 'relative z-10 border-champagne bg-champagne text-ink' : 'border-line text-bone/80 hover:text-bone',
                      )}
                    >
                      {b === null ? 'Any' : `${b}+`}
                    </button>
                  ))}
                </div>
              </div>
              <SelectField className="col-span-2 lg:col-span-1" label="Sort by" value={filters.sort} onChange={(v) => update({ sort: v as SortOption })} options={SORT_OPTIONS} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Row 3: count + clear */}
      <div className="flex items-center justify-between border-t border-line py-4 text-sm">
        <p aria-live="polite" className="text-stone">
          <span className="font-serif text-xl text-bone">{resultCount}</span> {resultCount === 1 ? 'residence' : 'residences'}
          {active > 0 && <span> · {active} {active === 1 ? 'filter' : 'filters'} applied</span>}
        </p>
        <button
          type="button"
          onClick={clear}
          disabled={active === 0 && filters.sort === 'featured'}
          className="link-underline text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-bone transition-opacity disabled:pointer-events-none disabled:opacity-30"
        >
          Clear all
        </button>
      </div>
    </div>
  )
}
