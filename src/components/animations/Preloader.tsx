import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const ease = [0.76, 0, 0.24, 1] as const

/** Brief first-visit intro curtain. Skipped for reduced motion and repeat visits in a session. */
export function Preloader() {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem('verve:intro') !== '1'
  })

  useEffect(() => {
    if (!show) return
    sessionStorage.setItem('verve:intro', '1')
    const t = setTimeout(() => setShow(false), 1700)
    return () => clearTimeout(t)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1, ease }}
        >
          <div className="overflow-hidden">
            <motion.p
              className="font-serif text-5xl font-light tracking-[0.18em] text-bone md:text-7xl"
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '-100%' }}
              transition={{ duration: 1, ease }}
            >
              V<span className="text-champagne">É</span>RVE
            </motion.p>
          </div>
          <motion.span
            className="absolute bottom-16 left-1/2 h-px w-40 -translate-x-1/2 origin-left bg-champagne"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
