import type { Property, PropertyCategory, SortOption } from '../types'

export interface PropertyFilters {
  q: string
  type: PropertyCategory | ''
  min: number | null
  max: number | null
  beds: number | null
  sort: SortOption
}

export const EMPTY_FILTERS: PropertyFilters = { q: '', type: '', min: null, max: null, beds: null, sort: 'featured' }

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

export function filterProperties(list: Property[], f: PropertyFilters): Property[] {
  const q = norm(f.q)
  const result = list.filter((p) => {
    if (q && !norm(`${p.location} ${p.city} ${p.country} ${p.name}`).includes(q)) return false
    if (f.type && p.category !== f.type) return false
    if (f.min !== null && p.price < f.min) return false
    if (f.max !== null && p.price > f.max) return false
    if (f.beds !== null && p.bedrooms < f.beds) return false
    return true
  })

  switch (f.sort) {
    case 'price-asc':
      return result.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return result.sort((a, b) => b.price - a.price)
    case 'newest':
      return result.sort((a, b) => b.listedAt.localeCompare(a.listedAt))
    default:
      return result.sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
  }
}

export function countActive(f: PropertyFilters): number {
  return [f.q, f.type, f.min, f.max, f.beds].filter((v) => v !== '' && v !== null).length
}
