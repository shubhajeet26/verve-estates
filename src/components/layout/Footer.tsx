import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { Newsletter } from './Newsletter'
import { CONTACT, NAV_LINKS, SOCIALS } from '../../data/site'
import { FEATURED_PROPERTIES } from '../../data/properties'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-line bg-ink-2 pt-24 pb-10 lg:pt-32">
      <div className="container-luxe">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-8 max-w-sm font-serif text-2xl font-light leading-snug text-bone/90">
              Beyond Address. <span className="italic text-champagne">Beyond Ordinary.</span>
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-stone">
              A private real estate practice representing carefully curated residences, architectural landmarks and investment properties around the world.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-[1fr_1fr_1.35fr] lg:col-span-7">
            <div>
              <p className="eyebrow-muted mb-6">Navigate</p>
              <ul className="space-y-3 text-sm">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="link-underline text-bone/80 hover:text-bone">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow-muted mb-6">Residences</p>
              <ul className="space-y-3 text-sm">
                {FEATURED_PROPERTIES.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/properties/${p.slug}`} className="link-underline text-bone/80 hover:text-bone">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow-muted mb-6">Contact</p>
              <ul className="space-y-3 text-sm text-bone/80">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="link-underline hover:text-bone">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a href={CONTACT.phoneHref} className="link-underline hover:text-bone">
                    {CONTACT.phone}
                  </a>
                </li>
                <li className="text-stone">{CONTACT.office}</li>
              </ul>
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="link-underline text-[0.66rem] uppercase tracking-[0.22em] text-stone hover:text-bone">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="hairline my-16" />

        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <Newsletter />
          </div>
          <p aria-hidden="true" className="select-none font-serif text-[clamp(4.5rem,14vw,12rem)] font-light leading-[0.8] tracking-[0.04em] text-bone/[0.06] lg:col-span-7 lg:text-right">
            VÉRVE
          </p>
        </div>

        <div className="hairline mt-12 mb-8" />

        <div className="flex flex-col gap-4 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} VÉRVE ESTATES. A fictional brand — portfolio demonstration.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="link-underline hover:text-bone">
              Privacy Policy
            </Link>
            <Link to="/terms" className="link-underline hover:text-bone">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
