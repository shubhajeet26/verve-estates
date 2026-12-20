import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Move3d, Pause, Play, Sun, Moon } from 'lucide-react'
import { Img } from '../ui/Img'
import { SplitText } from '../ui/SplitText'
import { SceneErrorBoundary } from '../three/SceneGate'
import type { Mood } from '../three/PavilionScene'
import { SCENE_FALLBACK_IMAGE } from '../../data/site'
import { useInView } from '../../hooks/useInView'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { useReveal } from '../../hooks/useReveal'
import { hasWebGL } from '../../lib/webgl'
import { cn } from '../../lib/cn'

const PavilionScene = lazy(() => import('../three/PavilionScene'))

function Fallback({ note }: { note?: string }) {
  return (
    <div className="absolute inset-0">
      <Img photo={SCENE_FALLBACK_IMAGE} alt="Dark timber residence façade lit at night" sizes="100vw" />
      <div className="absolute inset-0 bg-ink/55" />
      {note && <p className="absolute bottom-5 left-5 right-5 text-xs text-bone/70">{note}</p>}
    </div>
  )
}

/** Interactive 3D study of an original pavilion — lazy-loaded, paused off-screen, image fallback on small devices. */
export function PavilionStudy() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  const [stageRef, inView] = useInView<HTMLDivElement>({ rootMargin: '200px 0px' })
  const [seen, setSeen] = useState(false)
  const largeScreen = useMediaQuery('(min-width: 1024px)')
  const reduced = usePrefersReducedMotion()
  const [optIn, setOptIn] = useState(false)
  const [mood, setMood] = useState<Mood>('dusk')
  const [rotate, setRotate] = useState(true)
  const webgl = typeof window !== 'undefined' && hasWebGL()

  useEffect(() => {
    if (inView) setSeen(true)
  }, [inView])

  useEffect(() => {
    if (reduced) setRotate(false)
  }, [reduced])

  const canRender = webgl && (largeScreen || optIn)
  const mount = canRender && seen

  return (
    <section ref={ref} className="relative border-t border-line py-28 md:py-40" aria-labelledby="study-title">
      <div className="container-luxe">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-4" data-reveal="fade">
              <span className="font-serif text-sm italic text-stone">(06)</span>
              <span className="h-px w-10 bg-champagne/60" />
              <p className="eyebrow">The Pavilion Study</p>
            </div>
            <SplitText id="study-title" text={'Explore the form\nin three dimensions.'} accent={['three', 'dimensions.']} className="display text-[clamp(2.4rem,5vw,4.8rem)]" />
          </div>
          <p className="max-w-md text-[0.95rem] leading-relaxed text-stone lg:col-span-4 lg:col-start-9 lg:pb-2" data-reveal="up">
            An original architectural study — a cantilevered timber volume floating above a glass pavilion and infinity pool. Drag to orbit, and shift the light from day to dusk.
          </p>
        </div>

        <div ref={stageRef} className="relative mt-14 aspect-[4/5] w-full overflow-hidden border border-line bg-ink-2 sm:aspect-[16/10] lg:aspect-[21/9]" data-reveal="fade">
          {mount ? (
            <SceneErrorBoundary fallback={<Fallback note="Interactive 3D isn’t available on this device." />}>
              <Suspense fallback={<Fallback />}>
                <div className="absolute inset-0 touch-pan-y" data-cursor="Drag">
                  <PavilionScene mood={mood} active={inView} autoRotate={rotate} />
                </div>
              </Suspense>
            </SceneErrorBoundary>
          ) : (
            <Fallback />
          )}

          {/* mobile / tablet opt-in */}
          {!canRender && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
              <Move3d className="h-8 w-8 text-champagne" strokeWidth={1.2} aria-hidden="true" />
              {webgl ? (
                <>
                  <p className="max-w-xs text-sm text-bone/85">A lightweight preview is shown on smaller screens to save battery and data.</p>
                  <button type="button" onClick={() => setOptIn(true)} className="border border-bone/40 bg-ink/40 px-6 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] backdrop-blur-md transition-colors hover:bg-bone hover:text-ink">
                    Load interactive model
                  </button>
                </>
              ) : (
                <p className="max-w-xs text-sm text-bone/85">Your browser doesn’t support WebGL, so a photograph is shown instead.</p>
              )}
            </div>
          )}

          {/* Controls */}
          <AnimatePresence>
            {mount && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 md:bottom-6 md:left-6 md:right-6">
                <div role="group" aria-label="Lighting" className="flex border border-bone/25 bg-ink/50 backdrop-blur-md">
                  {(['day', 'dusk'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={mood === m}
                      onClick={() => setMood(m)}
                      className={cn('flex items-center gap-2 px-4 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] transition-colors', mood === m ? 'bg-bone text-ink' : 'text-bone/80 hover:text-bone')}
                    >
                      {m === 'day' ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
                      {m}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden text-[0.62rem] uppercase tracking-[0.25em] text-bone/60 sm:inline">Drag to orbit</span>
                  <button
                    type="button"
                    onClick={() => setRotate((r) => !r)}
                    aria-pressed={rotate}
                    aria-label={rotate ? 'Pause rotation' : 'Resume rotation'}
                    className="flex h-10 w-10 items-center justify-center border border-bone/25 bg-ink/50 backdrop-blur-md hover:bg-bone hover:text-ink"
                  >
                    {rotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <p className="pointer-events-none absolute right-5 top-5 text-[0.6rem] uppercase tracking-[0.3em] text-bone/50 md:right-6 md:top-6">Study N°01 — Original model</p>
        </div>
      </div>
    </section>
  )
}
