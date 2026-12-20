import { useRef } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { SplitText } from '../components/ui/SplitText'
import { InquiryForm } from '../components/forms/InquiryForm'
import { MapPlaceholder } from '../components/ui/MapPlaceholder'
import { Img } from '../components/ui/Img'
import { CONTACT, SOCIALS } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function ContactPage() {
  useDocumentTitle('Contact')
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)

  const details = [
    { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Phone, label: 'Telephone', value: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: MapPin, label: 'Office', value: CONTACT.office },
    { icon: Clock, label: 'Hours', value: CONTACT.hours },
  ]

  return (
    <div ref={ref}>
      <section className="relative overflow-hidden pt-40 pb-20 md:pt-52 md:pb-28" aria-labelledby="contact-title">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-8 flex items-center gap-4" data-reveal="fade">
              <span className="h-px w-10 bg-champagne/60" />
              <p className="eyebrow">Book a Consultation</p>
            </div>
            <SplitText as="h1" id="contact-title" text={"Let's Find Something\nExtraordinary."} accent={['Extraordinary.']} className="display text-[clamp(2.9rem,7vw,7rem)]" />
            <p className="mt-10 max-w-lg text-base leading-relaxed text-stone md:text-lg" data-reveal="up">
              Tell us a little about what you are looking for. Every conversation is private, unhurried and without obligation.
            </p>

            <div className="mt-16 border-t border-line pt-14" data-reveal="up">
              <InquiryForm submitLabel="Arrange a Consultation" />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Contact details">
            <div className="lg:sticky lg:top-28">
              <div className="relative hidden aspect-[4/5] overflow-hidden lg:block" data-reveal="mask">
                <Img photo="1616137466211-f939a420be84" alt="Light-filled salon with tall windows" ratio={0.8} sizes="30vw" priority />
              </div>
              <ul className="mt-10 divide-y divide-line border-y border-line">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-5 py-5" data-reveal="up">
                    <Icon className="mt-1 h-4 w-4 shrink-0 text-champagne" strokeWidth={1.4} aria-hidden="true" />
                    <div>
                      <p className="text-[0.62rem] uppercase tracking-[0.24em] text-stone">{label}</p>
                      {href ? (
                        <a href={href} className="link-underline mt-1 inline-block break-all text-bone hover:text-champagne-soft">
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 text-bone">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-6" data-reveal="fade">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-underline text-[0.66rem] uppercase tracking-[0.22em] text-stone hover:text-bone">
                    {s.label}
                  </a>
                ))}
              </div>
              <p className="mt-8 text-xs leading-relaxed text-stone/70">Sample contact details for a fictional brand. Consultations are by appointment only.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="container-luxe pb-28 md:pb-40" aria-label="Office location">
        <div data-reveal="up">
          <MapPlaceholder className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/8]" label="New York, USA" sublabel="Private office — by appointment. Address shared on confirmation." />
        </div>
      </section>
    </div>
  )
}
