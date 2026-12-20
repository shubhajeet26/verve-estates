# VÉRVE ESTATES — Luxury Real Estate Experience

*Beyond Address. Beyond Ordinary.*

A portfolio-grade, fully functional front end for a fictional luxury real estate agency.
All residences, people, testimonials and contact details are **fictional demonstration content**.

## Stack
React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion (Framer Motion) · GSAP + ScrollTrigger ·
Three.js · React Three Fiber · Drei · React Router · Lucide icons

## Run
```bash
npm install
npm run dev        # http://127.0.0.1:5180
npm run build      # typecheck + production build
npm run preview
```

## Pages
| Route | Page |
|---|---|
| `/` | Home — cinematic hero with 3D glass sculpture, philosophy, featured residences, scroll showcase, pinned “Why VÉRVE”, stats, horizontal destinations, interactive 3D pavilion, testimonials, CTA |
| `/properties` | Search, type / price / bedroom filters, sort, result count, empty state — all synced to the URL |
| `/properties/:slug` | Cinematic hero, sticky summary panel, gallery + lightbox (keyboard, swipe), amenities, location, enquiry form, similar residences |
| `/about` | Story, philosophy, mission & vision, values accordion, milestones, team |
| `/contact` | Validated consultation form with success / error states, contact details, illustrative map |
| `/privacy`, `/terms`, `*` | Legal pages and 404 |

## Structure
```
src/
  components/
    animations/   preloader, scroll progress, cursor
    forms/        shared enquiry form
    home/         homepage sections
    layout/       layout shell, footer, newsletter
    navigation/   navbar + mobile menu
    properties/   cards, filters, gallery, lightbox
    three/        R3F scenes (lazy-loaded) + error boundary
    ui/           buttons, images, typography, fields
  data/           properties + site content
  hooks/          reveal, in-view, filters, media queries…
  lib/            gsap setup, image CDN helpers, validation, formatting
  pages/          route components (lazy-loaded except Home)
  styles/         Tailwind theme + design tokens
  types/
```

## Motion architecture
- **GSAP / ScrollTrigger** owns scroll-driven motion: reveals (`data-reveal`), parallax (`data-parallax`),
  the showcase clip/scale, the pinned editorial section and the horizontal destinations track.
  Everything is created inside `useGSAP` + `gsap.matchMedia`, so it is reverted on unmount and
  disabled under `prefers-reduced-motion`.
- **Motion (Framer)** owns interaction: navigation, menu, buttons, card tilt, lightbox, accordion,
  forms and route transitions. The two libraries never animate the same DOM node.
- Native scrolling is never hijacked; pinning is desktop-only, and touch devices get scroll-snap rows.

## 3D
- Hero sculpture and the Pavilion Study are original models built from Three.js primitives.
- Both are code-split, mounted only when needed, paused when off-screen, and wrapped in an error
  boundary with static image fallbacks. Smaller screens show a photo with an opt-in to load the model.

## Notes
- Forms are front-end demonstrations: they validate and show genuine loading / success / error states,
  but **nothing is sent or stored**.
- Photography is served from the Unsplash CDN (Unsplash License) at responsive sizes; it is illustrative
  and does not depict the fictional properties.
