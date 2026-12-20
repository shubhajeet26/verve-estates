import { memo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Img } from '../ui/Img'
import { ArrowIcon } from '../ui/ArrowIcon'
import { PropertySpecs } from './PropertySpecs'
import { formatPrice, pad2 } from '../../lib/format'
import { useIsDesktop, usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import type { Property } from '../../types'
import { cn } from '../../lib/cn'

interface Props {
  property: Property
  index?: number
  /** width/height of the photo */
  ratio?: number
  sizes?: string
  className?: string
}

const spring = { stiffness: 150, damping: 18, mass: 0.6 }

/** Property card with restrained 3D perspective tilt and parallax image on desktop. */
export const PropertyCard = memo(function PropertyCard({ property, index, ratio = 4 / 5, sizes = '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw', className }: Props) {
  const ref = useRef<HTMLAnchorElement>(null)
  const desktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const tilt = desktop && !reduced

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), spring)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), spring)
  const imgX = useSpring(useTransform(px, [-0.5, 0.5], [12, -12]), spring)
  const imgY = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), spring)
  const glareX = useTransform(px, [-0.5, 0.5], ['0%', '100%'])
  const glareY = useTransform(py, [-0.5, 0.5], ['0%', '100%'])
  const glare = useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(245,241,233,0.14), transparent 55%)`)

  const onMove = (e: React.PointerEvent) => {
    if (!tilt || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div className={cn('[perspective:1400px]', className)}>
      <motion.div style={tilt ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined} className="group/card">
        <Link
          ref={ref}
          to={`/properties/${property.slug}`}
          onPointerMove={onMove}
          onPointerLeave={reset}
          data-cursor="View"
          className="group block"
          aria-label={`${property.name}, ${property.location} — ${formatPrice(property.price)}`}
        >
          <div className="relative overflow-hidden bg-card" style={{ aspectRatio: ratio }}>
            <motion.div className="absolute -inset-4" style={tilt ? { x: imgX, y: imgY } : undefined}>
              <div className="h-full w-full transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-[1.07]">
                <Img photo={property.cover.id} alt={property.cover.alt} ratio={ratio} sizes={sizes} maxWidth={1440} />
              </div>
            </motion.div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20 opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
            {tilt && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: glare }} />}

            <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5" style={{ transform: tilt ? 'translateZ(40px)' : undefined }}>
              <span className="border border-bone/30 bg-ink/30 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-bone backdrop-blur-md">
                {property.typeLabel}
              </span>
              {index !== undefined && <span className="font-serif text-sm italic text-bone/80">N°{pad2(index + 1)}</span>}
            </div>

            <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-bone/40 text-bone backdrop-blur-sm transition-all duration-700 ease-[var(--ease-luxe)] group-hover:border-champagne group-hover:bg-champagne group-hover:text-ink">
              <ArrowIcon diagonal className="text-base" />
            </div>
          </div>

          <div className="pt-6">
            <h3 className="font-serif text-[clamp(1.6rem,2.2vw,2rem)] font-light leading-tight text-bone transition-colors duration-500 group-hover:text-champagne-soft">{property.name}</h3>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <p className="min-w-0 truncate text-[0.8rem] tracking-wide text-stone">{property.location}</p>
              <p className="shrink-0 font-serif text-xl text-bone">{formatPrice(property.price)}</p>
            </div>
            <div className="relative mt-5 h-px bg-line">
              <span className="absolute inset-y-0 left-0 w-full origin-left scale-x-0 bg-champagne transition-transform duration-1000 ease-[var(--ease-luxe)] group-hover:scale-x-100" />
            </div>
            <PropertySpecs property={property} className="mt-4" />
          </div>
        </Link>
      </motion.div>
    </div>
  )
})
