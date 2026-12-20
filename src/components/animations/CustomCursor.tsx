import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useIsDesktop, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

/**
 * Augments (never replaces) the native cursor: a soft ring that trails it and
 * expands with a label over elements marked `data-cursor="View"`.
 */
export function CustomCursor() {
  const desktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 })
  const [label, setLabel] = useState<string | null>(null)
  const [hoverLink, setHoverLink] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!desktop || reduced) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const t = e.target as HTMLElement | null
      const labelled = t?.closest<HTMLElement>('[data-cursor]')
      setLabel(labelled?.dataset.cursor ?? null)
      setHoverLink(!labelled && !!t?.closest('a, button, [role="button"], input, select, textarea, label'))
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [desktop, reduced, x, y])

  if (!desktop || reduced) return null

  const size = label ? 96 : hoverLink ? 44 : 28
  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[80]" style={{ x: sx, y: sy }}>
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border"
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          backgroundColor: label ? 'rgba(201,173,122,0.92)' : 'rgba(201,173,122,0)',
          borderColor: label ? 'rgba(201,173,122,0)' : hoverLink ? 'rgba(201,173,122,0.8)' : 'rgba(245,241,233,0.35)',
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {label && <span className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ink">{label}</span>}
      </motion.div>
    </motion.div>
  )
}
