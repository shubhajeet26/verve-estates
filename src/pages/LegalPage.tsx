import { PageHero } from '../components/ui/PageHero'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['Demonstration website', 'VÉRVE ESTATES is a fictional brand created for a portfolio demonstration. This site has no backend: forms validate in your browser and display a confirmation, but nothing you type is transmitted, stored or shared.'],
      ['Cookies and storage', 'The site stores a single session flag in your browser so the introductory animation plays once per visit. No analytics, advertising or tracking cookies are used.'],
      ['Third-party content', 'Photography is served from the Unsplash image CDN and fonts from Google Fonts. Those services may receive standard request information such as your IP address, under their own policies.'],
      ['Contact', 'This is a demonstration; the email address and phone number shown use reserved example values and are not monitored.'],
    ],
  },
  terms: {
    title: 'Terms of Use',
    sections: [
      ['No offer', 'All residences, prices, descriptions, testimonials and team profiles are fictional sample content. Nothing on this site constitutes an offer, advice or a representation about any real property.'],
      ['Imagery', 'Photographs are used under the Unsplash License and are illustrative only; they do not depict the fictional properties described.'],
      ['Use of the site', 'You may browse and share this demonstration freely. The design and code are presented as a portfolio piece.'],
    ],
  },
} as const

export default function LegalPage({ kind }: { kind: keyof typeof CONTENT }) {
  const c = CONTENT[kind]
  useDocumentTitle(c.title)
  return (
    <>
      <PageHero eyebrow="Legal" title={c.title}>
        Last updated December 2026.
      </PageHero>
      <section className="container-luxe pb-32">
        <div className="max-w-2xl divide-y divide-line border-y border-line">
          {c.sections.map(([h, p]) => (
            <div key={h} className="py-10">
              <h2 className="font-serif text-3xl font-light">{h}</h2>
              <p className="mt-4 leading-relaxed text-stone">{p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
