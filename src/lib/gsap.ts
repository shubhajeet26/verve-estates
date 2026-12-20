import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)
gsap.defaults({ ease: 'power3.out', duration: 1.1 })

export { gsap, ScrollTrigger, useGSAP }

/** Media query used with gsap.matchMedia so all scroll motion respects reduced-motion. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
