import type { RefObject } from 'react'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../lib/gsap'

/**
 * Scroll-triggered reveals for everything inside `scope` marked with:
 *  - data-reveal="up"    → fade + rise
 *  - data-reveal="fade"  → fade only
 *  - data-reveal="mask"  → image clip-path wipe (child img scales back)
 *  - data-reveal="lines" → staggered word/line reveal (uses <SplitText/> markup)
 *  - data-parallax="n"   → scrubbed vertical parallax (n = yPercent amplitude)
 * GSAP owns these elements exclusively — no Framer Motion on the same nodes.
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(scope)

        q('[data-reveal="up"]').forEach((el: Element) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 48 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.2,
              delay: Number((el as HTMLElement).dataset.delay ?? 0),
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            },
          )
        })

        q('[data-reveal="fade"]').forEach((el: Element) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 1.6,
              delay: Number((el as HTMLElement).dataset.delay ?? 0),
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            },
          )
        })

        q('[data-reveal="mask"]').forEach((el: Element) => {
          const img = el.querySelector('img')
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
          tl.fromTo(
            el,
            { autoAlpha: 1, clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' },
          )
          if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 2, ease: 'expo.out' }, 0.2)
        })

        q('[data-reveal="lines"]').forEach((el: Element) => {
          const words = el.querySelectorAll('.split-inner')
          gsap.set(el, { autoAlpha: 1 })
          gsap.fromTo(
            words,
            { yPercent: 115 },
            {
              yPercent: 0,
              duration: 1.3,
              ease: 'expo.out',
              stagger: 0.06,
              delay: Number((el as HTMLElement).dataset.delay ?? 0),
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            },
          )
        })

        // data-parallax="-12" → moves yPercent from +v to -v while crossing the viewport
        q('[data-parallax]').forEach((el: Element) => {
          const v = Number((el as HTMLElement).dataset.parallax ?? 10)
          gsap.fromTo(
            el,
            { yPercent: v },
            { yPercent: -v, ease: 'none', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true } },
          )
        })
      })

      // Images that finish loading can change layout — keep trigger positions honest.
      const imgs = scope.current?.querySelectorAll('img') ?? []
      const refresh = () => ScrollTrigger.refresh()
      let pending = 0
      imgs.forEach((img) => {
        if (!img.complete) {
          pending++
          img.addEventListener('load', refresh, { once: true })
        }
      })
      if (pending === 0) requestAnimationFrame(refresh)

      return () => {
        imgs.forEach((img) => img.removeEventListener('load', refresh))
        mm.revert()
      }
    },
    { scope, dependencies: deps },
  )
}
