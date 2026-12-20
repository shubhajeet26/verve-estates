import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CATEGORIES } from '../data/properties'
import { EMPTY_FILTERS, type PropertyFilters } from '../lib/filterProperties'
import type { PropertyCategory, SortOption } from '../types'

const SORTS: SortOption[] = ['featured', 'price-asc', 'price-desc', 'newest']
const toNum = (v: string | null) => (v === null || v === '' || Number.isNaN(Number(v)) ? null : Number(v))

/** Filters live in the URL so results are shareable and survive back/forward navigation. */
export function usePropertyFilters() {
  const [params, setParams] = useSearchParams()

  const filters: PropertyFilters = useMemo(() => {
    const type = params.get('type') ?? ''
    const sort = (params.get('sort') ?? 'featured') as SortOption
    return {
      q: params.get('q') ?? '',
      type: CATEGORIES.includes(type as PropertyCategory) ? (type as PropertyCategory) : '',
      min: toNum(params.get('min')),
      max: toNum(params.get('max')),
      beds: toNum(params.get('beds')),
      sort: SORTS.includes(sort) ? sort : 'featured',
    }
  }, [params])

  const update = useCallback(
    (patch: Partial<PropertyFilters>) => {
      setParams(
        () => {
          // Read the live URL rather than the render-time snapshot so rapid successive
          // updates (e.g. clear search → pick a category) never resurrect stale values.
          const next = new URLSearchParams(window.location.search)
          Object.entries(patch).forEach(([k, v]) => {
            const def = EMPTY_FILTERS[k as keyof PropertyFilters]
            if (v === null || v === '' || v === def) next.delete(k)
            else next.set(k, String(v))
          })
          return next
        },
        { replace: true, preventScrollReset: true },
      )
    },
    [setParams],
  )

  const clear = useCallback(() => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true }), [setParams])

  return { filters, update, clear }
}
