export type PropertyCategory = 'Villas' | 'Penthouses' | 'Apartments' | 'Estates' | 'Coastal Homes'

export interface PropertyImage {
  /** Unsplash photo id (the part after `photo-`) */
  id: string
  alt: string
}

export interface Property {
  slug: string
  name: string
  location: string
  city: string
  country: string
  price: number
  category: PropertyCategory
  /** Editorial label shown on the card badge, e.g. "Luxury Villa" */
  typeLabel: string
  bedrooms: number
  bathrooms: number
  area: number
  yearBuilt: number
  /** ISO date the listing went live — used for "newest" sorting */
  listedAt: string
  featured?: boolean
  tagline: string
  description: string[]
  highlights: string[]
  amenities: string[]
  locationNotes: string
  cover: PropertyImage
  gallery: PropertyImage[]
}

export interface Testimonial {
  quote: string
  name: string
  property: string
  location: string
}

export interface TeamMember {
  name: string
  role: string
  based: string
  bio: string
  photo: string
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest'
