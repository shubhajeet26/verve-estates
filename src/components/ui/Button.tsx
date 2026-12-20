import { Link } from 'react-router-dom'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowIcon } from './ArrowIcon'
import { Magnetic } from './Magnetic'
import { cn } from '../../lib/cn'

type Variant = 'solid' | 'outline' | 'ghost'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  arrow?: boolean
  magnetic?: boolean
  className?: string
  size?: 'md' | 'lg'
}

const styles: Record<Variant, string> = {
  solid: 'bg-bone text-ink border border-bone',
  outline: 'border border-line-strong text-bone',
  ghost: 'text-bone px-0! border-0',
}

function Inner({ children, arrow, variant }: { children: ReactNode; arrow?: boolean; variant: Variant }) {
  return (
    <>
      {variant !== 'ghost' && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-y-100',
            variant === 'solid' ? 'bg-champagne' : 'bg-bone',
          )}
        />
      )}
      <span
        className={cn(
          'relative z-10 flex items-center gap-3 transition-colors duration-500',
          variant === 'outline' && 'group-hover:text-ink',
          variant === 'ghost' && 'link-underline',
        )}
      >
        {children}
        {arrow && <ArrowIcon className="text-[1.05em]" />}
      </span>
    </>
  )
}

const base =
  'group relative inline-flex items-center justify-center overflow-hidden whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.22em] select-none'
const sizes = { md: 'h-12 px-7', lg: 'h-14 px-9' }

export function ButtonLink({
  to,
  children,
  variant = 'solid',
  arrow = true,
  magnetic = true,
  className,
  size = 'md',
  ...rest
}: BaseProps & { to: string; 'aria-label'?: string; onClick?: () => void }) {
  const el = (
    <Link to={to} className={cn(base, sizes[size], styles[variant], className)} {...rest}>
      <Inner arrow={arrow} variant={variant}>
        {children}
      </Inner>
    </Link>
  )
  return magnetic ? <Magnetic>{el}</Magnetic> : el
}

export function Button({
  children,
  variant = 'solid',
  arrow = true,
  magnetic = false,
  className,
  size = 'md',
  ...rest
}: BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>) {
  const el = (
    <button className={cn(base, sizes[size], styles[variant], 'disabled:opacity-50 disabled:pointer-events-none', className)} {...rest}>
      <Inner arrow={arrow} variant={variant}>
        {children}
      </Inner>
    </button>
  )
  return magnetic ? <Magnetic>{el}</Magnetic> : el
}
