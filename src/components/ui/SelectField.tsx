import { ChevronDown } from 'lucide-react'
import { useId } from 'react'
import { cn } from '../../lib/cn'

interface Option {
  value: string
  label: string
}

export function SelectField({ label, value, onChange, options, className }: { label: string; value: string; onChange: (v: string) => void; options: Option[]; className?: string }) {
  const id = useId()
  return (
    <div className={cn('relative', className)}>
      <label htmlFor={id} className="eyebrow-muted block text-[0.6rem]">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field pt-3! pr-8 text-sm">
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute bottom-3 right-0 h-4 w-4 text-stone" aria-hidden="true" />
    </div>
  )
}
