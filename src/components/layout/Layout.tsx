import { Suspense, useLayoutEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Navbar } from '../navigation/Navbar'
import { Footer } from './Footer'
import { ScrollProgress } from '../animations/ScrollProgress'
import { CustomCursor } from '../animations/CustomCursor'
import { Preloader } from '../animations/Preloader'
import { PageLoader } from './PageLoader'
import { ScrollTrigger } from '../../lib/gsap'

const ease = [0.76, 0, 0.24, 1] as const

/** Freezes the outlet so the exiting route keeps rendering during its exit animation. */
function AnimatedOutlet() {
  const outlet = useOutlet()
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.div key={location.pathname} className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.35 } }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          <Suspense fallback={<PageLoader />}>{outlet}</Suspense>
        </motion.div>
        {/* Curtain wipe */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] origin-bottom bg-ink-2"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0, transition: { duration: 0.8, ease, delay: 0.1 } }}
          exit={{ scaleY: 1, transformOrigin: 'top', transition: { duration: 0.55, ease } }}
          style={{ transformOrigin: 'bottom' }}
        />
      </motion.div>
    </AnimatePresence>
  )
}

export function Layout() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    // Recompute scroll-trigger positions once the new route has painted
    const t = setTimeout(() => ScrollTrigger.refresh(), 900)
    return () => clearTimeout(t)
  }, [pathname])

  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <AnimatedOutlet />
      </main>
      <Footer />
    </>
  )
}
