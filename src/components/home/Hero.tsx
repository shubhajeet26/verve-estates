import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Img } from '../ui/Img'
import { ButtonLink } from '../ui/Button'
import { SceneErrorBoundary } from '../three/SceneGate'
import { HERO_IMAGE } from '../../data/site'
import { useIsDesktop, usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { useInView } from '../../hooks/useInView'
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap'
import { hasWebGL } from '../../lib/webgl'

const HeroSculpture = lazy(() => import('../three/HeroSculpture'))

// Evaluated before the Preloader marks the session, so the hero waits for the intro curtain.
const FIRST_VISIT = typeof window !== 'undefined' && sessionStorage.getItem('verve:intro') !== '1'
const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0 })
  const parallaxRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const desktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const [show3D, setShow3D] = useState(false)
  const pointer = useRef({ x: 0, y: 0 })
  const delay = FIRST_VISIT && !reduced ? 1.45 : 0.15

  // Mouse-follow (desktop): image drifts a few pixels opposite to the cursor
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const imgX = useTransform(sx, (v) => v * -14)
  const imgY = useTransform(sy, (v) => v * -10)

  useEffect(() => {
    // Defer the WebGL sculpture until after first paint, desktop + capable devices only
    if (!desktop || reduced || !hasWebGL()) return
    const id = window.setTimeout(() => setShow3D(true), (delay + 1.2) * 1000)
    return () => clearTimeout(id)
  }, [desktop, reduced, delay])

  // GSAP owns scroll parallax on separate wrapper nodes
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.to(parallaxRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to(contentRef.current, {
          yPercent: -18,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: '80% top', scrub: true },
        })
      })
      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  const onPointerMove = (e: React.PointerEvent) => {
    if (!desktop || reduced) return
    const nx = (e.clientX / window.innerWidth) * 2 - 1
    const ny = (e.clientY / window.innerHeight) * 2 - 1
    mx.set(nx)
    my.set(ny)
    pointer.current = { x: nx, y: ny }
  }

  const lines = ['Find Your Place', 'Beyond Ordinary.']

  return (
    <section ref={sectionRef} onPointerMove={onPointerMove} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink" aria-label="Introduction">
      {/* Background image: GSAP parallax (outer) → Framer reveal (middle) → Framer mouse drift (inner) */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <motion.div
          className="absolute inset-0"
          initial={reduced ? false : { clipPath: 'inset(12% 8% 12% 8%)', scale: 1.18 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
          transition={{ duration: 2.2, ease: [0.76, 0, 0.24, 1], delay: delay - 0.1 }}
        >
          <motion.div className="absolute -inset-6" style={{ x: imgX, y: imgY }}>
            <Img photo={HERO_IMAGE} alt="Contemporary villa with glass walls and an illuminated pool at blue hour" priority quality={78} />
          </motion.div>
        </motion.div>
      </div>

      {/* Readability gradients */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-ink/10" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
      <div aria-hidden="true" className="grain absolute inset-0 overflow-hidden" />

      {/* 3D sculpture — complements, never covers, the copy */}
      {show3D && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[16%] right-[3vw] top-[14%] hidden w-[34vw] max-w-[620px] lg:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <SceneErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <HeroSculpture pointer={pointer} active={inView} />
            </Suspense>
          </SceneErrorBoundary>
        </motion.div>
      )}

      <div ref={contentRef} className="container-luxe relative z-10 flex h-full flex-col justify-end pb-28 md:pb-32 lg:justify-center lg:pb-0">
        <motion.p
          className="eyebrow mb-8 flex items-center gap-4"
          initial={reduced ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease, delay: delay + 0.3 }}
        >
          <span className="h-px w-10 bg-champagne" />
          The Art of Exceptional Living
        </motion.p>

        <h1 className="display max-w-[14ch] text-[clamp(2.75rem,9vw,9.5rem)] text-bone" aria-label="Find Your Place Beyond Ordinary.">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
              <motion.span
                className={`block ${i === 1 ? 'italic text-champagne-soft' : ''}`}
                initial={reduced ? false : { y: '110%', rotate: 2 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 1.4, ease, delay: delay + 0.45 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-8 max-w-[34rem] text-base leading-relaxed text-bone/75 md:text-lg"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: delay + 0.8 }}
        >
          Discover extraordinary residences curated for those who appreciate architecture, elegance, and timeless living.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: delay + 0.95 }}
        >
          <ButtonLink to="/properties" size="lg">
            Explore Residences
          </ButtonLink>
          <ButtonLink to="/about" variant="ghost" size="lg" className="justify-start">
            Discover Our Story
          </ButtonLink>
        </motion.div>
      </div>

      {/* Bottom rail: scroll indicator + location */}
      <motion.div
        className="container-luxe absolute inset-x-0 bottom-0 z-10 flex items-end justify-between pb-8"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: delay + 1.3 }}
      >
        <a href="#philosophy" className="group flex items-center gap-4 text-[0.65rem] uppercase tracking-[0.3em] text-bone/70 hover:text-bone">
          <span className="relative block h-12 w-px overflow-hidden bg-bone/20">
            <span className="absolute inset-x-0 top-0 block h-1/2 animate-[scrollcue_2.2s_cubic-bezier(0.76,0,0.24,1)_infinite] bg-champagne" />
          </span>
          Scroll to explore
        </a>
        <div className="hidden text-right md:block">
          <p className="eyebrow-muted">Featured Residence</p>
          <p className="mt-2 font-serif text-lg italic text-bone/90">Palm Jumeirah, Dubai</p>
          <p className="mt-1 text-[0.65rem] tracking-[0.2em] text-stone">25.1124° N — 55.1390° E</p>
        </div>
      </motion.div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}60%,100%{transform:translateY(200%)}}`}</style>
    </section>
  )
}
