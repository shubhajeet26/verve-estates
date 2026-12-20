import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { pad2 } from '../../lib/format'

export function Accordion({ items }: { items: Array<{ title: string; text: string }> }) {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.title} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${base}-h${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-7 text-left"
              >
                <span className="flex items-baseline gap-6">
                  <span className="font-serif text-sm italic text-champagne">{pad2(i + 1)}</span>
                  <span className="font-serif text-[clamp(1.6rem,2.6vw,2.3rem)] font-light transition-colors duration-500 group-hover:text-champagne-soft">{item.title}</span>
                </span>
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong">
                  <Plus className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-p${i}`}
                  role="region"
                  aria-labelledby={`${base}-h${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-xl pb-8 pl-12 text-[0.98rem] leading-relaxed text-stone">{item.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
