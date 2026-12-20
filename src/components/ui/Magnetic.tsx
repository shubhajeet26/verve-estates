import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useIsDesktop, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

/** Subtle magnetic pull toward the cursor — desktop + motion-OK only. */
export function Magnetic({ children, strength = 0.25, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const desktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 18, mass: 0.4 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 18, mass: 0.4 })
  const active = desktop && !reduced

  return (
    <motion.div
      ref={ref}
      className={className ?? 'inline-block'}
      style={active ? { x, y } : undefined}
      onPointerMove={(e) => {
        if (!active || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}
