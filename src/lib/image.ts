const BASE = 'https://images.unsplash.com/photo-'

export interface ImgOptions {
  w?: number
  h?: number
  q?: number
}

/** Build an optimised Unsplash CDN url (auto format = AVIF/WebP where supported). */
export function unsplash(id: string, { w = 1600, h, q = 72 }: ImgOptions = {}): string {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: String(q) })
  if (h) params.set('h', String(h))
  return `${BASE}${id}?${params.toString()}`
}

const WIDTHS = [480, 768, 1080, 1440, 1920, 2400]

export function unsplashSrcSet(id: string, ratio?: number, q?: number, max = 2400): string {
  return WIDTHS.filter((w) => w <= max)
    .map((w) => `${unsplash(id, { w, h: ratio ? Math.round(w / ratio) : undefined, q })} ${w}w`)
    .join(', ')
}
