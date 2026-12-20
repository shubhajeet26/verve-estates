import { useState, type ImgHTMLAttributes } from 'react'
import { unsplash, unsplashSrcSet } from '../../lib/image'
import { cn } from '../../lib/cn'

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  photo: string
  alt: string
  /** width / height — crops server-side for consistent aspect ratios */
  ratio?: number
  sizes?: string
  priority?: boolean
  quality?: number
  maxWidth?: number
}

/** Responsive, lazy, fade-in image backed by the Unsplash CDN. */
export function Img({ photo, alt, ratio, sizes = '100vw', priority, quality, maxWidth, className, onLoad, ...rest }: Props) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      src={unsplash(photo, { w: 1440, h: ratio ? Math.round(1440 / ratio) : undefined, q: quality })}
      srcSet={unsplashSrcSet(photo, ratio, quality, maxWidth)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      draggable={false}
      onLoad={(e) => {
        setLoaded(true)
        onLoad?.(e)
      }}
      className={cn(
        'h-full w-full object-cover transition-opacity duration-[1200ms] ease-[var(--ease-luxe)]',
        loaded ? 'opacity-100' : 'opacity-0',
        className,
      )}
      {...rest}
    />
  )
}
