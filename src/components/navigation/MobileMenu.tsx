import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'motion/react'
import { NAV_LINKS, CONTACT, SOCIALS } from '../../data/site'
import { useScrollLock } from '../../hooks/useScrollLock'
import { ArrowIcon } from '../ui/ArrowIcon'
import { pad2 } from '../../lib/format'

const ease = [0.22, 1, 0.36, 1] as const

export function MobileMenu({ onClose }: { onClose: () => void }) {
  useScrollLock(true)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-40 flex flex-col bg-ink-2 lg:hidden"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.8, ease }}
    >
      <div className="container-luxe flex flex-1 flex-col justify-between pb-10 pt-32">
        <ul className="space-y-2">
          {NAV_LINKS.map((l, i) => (
            <li key={l.to} className="overflow-hidden border-b border-line">
              <motion.div
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                exit={{ y: '110%', transition: { duration: 0.4, ease } }}
                transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.07 }}
              >
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group flex items-baseline justify-between py-4 font-serif text-[2.75rem] font-light leading-none ${isActive ? 'text-champagne' : 'text-bone'}`
                  }
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-sans text-[0.65rem] tracking-[0.2em] text-stone">{pad2(i + 1)}</span>
                    {l.label}
                  </span>
                  <ArrowIcon className="text-xl text-stone" />
                </NavLink>
              </motion.div>
            </li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.6 }}
          className="space-y-8"
        >
          <NavLink to="/contact" onClick={onClose} className="flex h-14 items-center justify-center bg-bone text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ink">
            Book a Private Viewing
          </NavLink>
          <div className="flex flex-wrap justify-between gap-4 text-sm text-stone">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <div className="flex gap-5">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="text-[0.68rem] uppercase tracking-[0.2em]">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
