import { Bath, BedDouble, Ruler } from 'lucide-react'
import { formatNumber } from '../../lib/format'
import type { Property } from '../../types'
import { cn } from '../../lib/cn'

export function PropertySpecs({ property, className }: { property: Pick<Property, 'bedrooms' | 'bathrooms' | 'area'>; className?: string }) {
  const items = [
    { icon: BedDouble, value: property.bedrooms, label: 'Bedrooms', short: 'Beds' },
    { icon: Bath, value: property.bathrooms, label: 'Bathrooms', short: 'Baths' },
    { icon: Ruler, value: `${formatNumber(property.area)}`, label: 'Square feet', short: 'sq ft' },
  ]
  return (
    <ul className={cn('flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.78rem] text-stone', className)}>
      {items.map(({ icon: Icon, value, label, short }) => (
        <li key={label} className="flex items-center gap-2">
          <Icon className="h-3.5 w-3.5 text-champagne/80" strokeWidth={1.4} aria-hidden="true" />
          <span>
            <span className="text-bone/90">{value}</span> <span aria-hidden="true">{short}</span>
            <span className="sr-only">{label}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
