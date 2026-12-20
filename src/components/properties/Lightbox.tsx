import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { unsplash } from '../../lib/image'
import { useScrollLock } from '../../hooks/useScrollLock'
import { pad2 } from '../../lib/format'
import type { PropertyImage } from '../../types'
import { cn } from '../../lib/cn'

interface Props {
  images: PropertyImage[]
  index: number | null
  onClose: () => void
  onChange: (i: number) => void
  title: string
}

const ease = [0.22, 1, 0.36, 1] as const

export function Lightbox({ images, index, onClose, onChange, title }: Props) {
  const open = index !== null
  const closeRef = useRef<HTMLButtonElement>(null)
  const dir = useRef(1)
  useScrollLock(open)

  const go = useCallback(
    (delta: number) => {
      if (index === null) return
      dir.current = delta
      onChange((index + delta + images.length) % images.length)
    },
    [index, images.length, onChange],
  )

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab') {
        // simple focus trap
        const nodes = document.querySelectorAll<HTMLElement>('#lightbox button')
        if (!nodes.length) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus()
    }
  }, [open, go, onClose])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -400) go(1)
    else if (info.offset.x > 80 || info.velocity.x > 400) go(-1)
  }

  return createPortal(
    <AnimatePresence>
      {open && index !== null && (
        <motion.div
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          className="fixed inset-0 z-[95] flex flex-col bg-ink/[0.97] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <div className="flex items-center justify-between px-5 py-5 md:px-10">
            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-stone">
              <span className="text-bone">{pad2(index + 1)}</span> / {pad2(images.length)} <span className="ml-4 hidden sm:inline">{title}</span>
            </p>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close gallery" className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong transition-colors hover:border-champagne hover:text-champagne">
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 md:px-24">
            <AnimatePresence initial={false} custom={dir.current} mode="popLayout">
              <motion.img
                key={images[index].id}
                src={unsplash(images[index].id, { w: 2000, q: 80 })}
                alt={images[index].alt}
                custom={dir.current}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 80 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: d * -80 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={onDragEnd}
                className="max-h-full max-w-full cursor-grab touch-pan-y select-none object-contain active:cursor-grabbing"
                draggable={false}
              />
            </AnimatePresence>

            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-ink/40 transition-colors hover:border-champagne hover:text-champagne md:flex">
              <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-ink/40 transition-colors hover:border-champagne hover:text-champagne md:flex">
              <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>

          <div className="px-5 py-5 md:px-10">
            <p className="mb-4 text-center text-sm text-stone">{images[index].alt}</p>
            <div className="flex items-center justify-center gap-3">
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong md:hidden">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                {images.map((img, i) => (
                  <button
                    key={img.id + i}
                    type="button"
                    onClick={() => {
                      dir.current = i > index ? 1 : -1
                      onChange(i)
                    }}
                    aria-label={`View image ${i + 1}`}
                    aria-current={i === index}
                    className={cn('relative h-12 w-16 shrink-0 overflow-hidden transition-opacity md:h-14 md:w-20', i === index ? 'opacity-100 ring-1 ring-champagne' : 'opacity-40 hover:opacity-80')}
                  >
                    <img src={unsplash(img.id, { w: 160, h: 112, q: 50 })} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong md:hidden">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
