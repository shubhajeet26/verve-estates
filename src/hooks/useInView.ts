import { useEffect, useRef, useState, type RefObject } from 'react'

/** Lightweight IntersectionObserver hook. `once` keeps it true after first intersection. */
export function useInView<T extends Element>(
  options: IntersectionObserverInit & { once?: boolean } = {},
): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  const { once = false, root = null, rootMargin = '0px', threshold = 0 } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { root, rootMargin, threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once, root, rootMargin, threshold])

  return [ref, inView]
}
