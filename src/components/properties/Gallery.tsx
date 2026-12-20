import { useState } from 'react'
import { Expand } from 'lucide-react'
import { Img } from '../ui/Img'
import { Lightbox } from './Lightbox'
import type { PropertyImage } from '../../types'
import { cn } from '../../lib/cn'

/** Editorial gallery grid; every image opens the lightbox. */
export function Gallery({ images, title }: { images: PropertyImage[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null)
  // layout pattern for rhythm: wide, tall, tall, wide...
  const span = (i: number) => (i % 3 === 0 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/5]')

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 md:gap-5">
        {images.map((img, i) => (
          <button
            key={img.id + i}
            type="button"
            onClick={() => setIndex(i)}
            data-cursor="Enlarge"
            aria-label={`Enlarge image ${i + 1} of ${images.length}: ${img.alt}`}
            className={cn('group relative block overflow-hidden bg-card', span(i))}
            data-reveal="mask"
          >
            <div className="h-full w-full transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-105">
              <Img photo={img.id} alt={img.alt} ratio={i % 3 === 0 ? 16 / 9 : 4 / 5} sizes="(min-width:1024px) 40vw, 100vw" maxWidth={1920} />
            </div>
            <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink/50 opacity-0 backdrop-blur-md transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              <Expand className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} title={title} />
    </>
  )
}
