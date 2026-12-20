import { ButtonLink } from '../components/ui/Button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFoundPage({ title = 'Page not found', message = 'The page you are looking for has moved, or never existed.' }: { title?: string; message?: string }) {
  useDocumentTitle(title)
  return (
    <section className="container-luxe flex min-h-[90svh] flex-col items-start justify-center pt-32 pb-20">
      <p className="eyebrow mb-8">Error 404</p>
      <h1 className="display text-[clamp(3.5rem,10vw,10rem)]">
        Beyond <span className="italic text-champagne">address.</span>
      </h1>
      <p className="mt-8 max-w-md text-base leading-relaxed text-stone">
        <span className="block text-bone">{title}.</span>
        {message}
      </p>
      <div className="mt-12 flex flex-wrap gap-5">
        <ButtonLink to="/">Return Home</ButtonLink>
        <ButtonLink to="/properties" variant="outline">
          Browse Residences
        </ButtonLink>
      </div>
    </section>
  )
}
