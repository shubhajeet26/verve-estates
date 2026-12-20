import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Logo } from '../ui/Logo'
import { ButtonLink } from '../ui/Button'
import { MobileMenu } from './MobileMenu'
import { NAV_LINKS } from '../../data/site'
import { cn } from '../../lib/cn'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 40)
        // Hide on fast downward scroll past the hero, reveal on any upward scroll
        setHidden(y > 600 && y > last + 4)
        if (y < last - 4 || y < 600) setHidden(false)
        last = y
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? '-110%' : '0%' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-700',
          scrolled && !open ? 'border-b border-line bg-ink/75 backdrop-blur-xl' : 'border-b border-transparent bg-transparent',
        )}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bone focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <nav aria-label="Primary" className={cn('container-luxe flex items-center justify-between transition-[height] duration-700', scrolled ? 'h-[72px]' : 'h-[88px] lg:h-[104px]')}>
          <Logo onClick={() => setOpen(false)} className="relative z-[60]" />

          <ul className="hidden items-center gap-11 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    cn('link-underline text-[0.72rem] font-medium uppercase tracking-[0.24em] transition-colors duration-500', isActive ? 'text-bone' : 'text-bone/65 hover:text-bone')
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <ButtonLink to="/contact" variant="outline" arrow={false} className="h-11 px-6">
                Book a Private Viewing
              </ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative z-[60] -mr-2 flex h-12 w-12 items-center justify-center lg:hidden"
            >
              <span className="relative block h-3 w-7">
                <motion.span
                  className="absolute left-0 top-0 block h-px w-full bg-bone"
                  animate={open ? { top: '50%', rotate: 45 } : { top: '0%', rotate: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.span
                  className="absolute bottom-0 right-0 block h-px bg-bone"
                  animate={open ? { bottom: '50%', rotate: -45, width: '100%' } : { bottom: '0%', rotate: 0, width: '65%' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}
