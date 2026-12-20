import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/cn'

interface Common {
  label: string
  error?: string
  optional?: boolean
  className?: string
}

function Shell({ id, label, error, optional, className, children, filled }: Common & { id: string; children: ReactNode; filled: boolean }) {
  return (
    <div className={className}>
      <div className="group relative">
      {children}
      <label
        htmlFor={id}
        className={cn(
          'pointer-events-none absolute left-0 origin-left transition-all duration-500 ease-[var(--ease-luxe)]',
          'top-[1.65rem] text-base text-stone',
          'group-focus-within:top-0 group-focus-within:text-[0.62rem] group-focus-within:uppercase group-focus-within:tracking-[0.24em] group-focus-within:text-champagne',
          filled && 'top-0! text-[0.62rem]! uppercase tracking-[0.24em]',
        )}
      >
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal text-stone/60">(optional)</span>}
      </label>
      {/* animated focus line */}
      <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-champagne transition-transform duration-700 ease-[var(--ease-luxe)] group-focus-within:scale-x-100" />
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-xs text-[#e0a39a]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export function TextField({ label, error, optional, className, value, ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <Shell id={id} label={label} error={error} optional={optional} className={className} filled={!!value}>
      <input
        id={id}
        value={value}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn('field', error && 'border-[#e0a39a]/60')}
        placeholder={label}
        {...rest}
      />
    </Shell>
  )
}

export function TextAreaField({ label, error, optional, className, value, ...rest }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <Shell id={id} label={label} error={error} optional={optional} className={className} filled={!!value}>
      <textarea
        id={id}
        value={value}
        rows={4}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn('field resize-none', error && 'border-[#e0a39a]/60')}
        placeholder={label}
        {...rest}
      />
    </Shell>
  )
}

export function SelectInput({
  label,
  error,
  optional,
  className,
  value,
  options,
  ...rest
}: Common & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'children'> & { options: string[] }) {
  const id = useId()
  return (
    <Shell id={id} label={label} error={error} optional={optional} className={className} filled={!!value}>
      <select id={id} value={value} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={cn('field pr-8', !value && 'text-transparent', error && 'border-[#e0a39a]/60')} {...rest}>
        <option value="" disabled hidden />
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-0 top-[1.8rem] h-4 w-4 text-stone" aria-hidden="true" />
    </Shell>
  )
}
