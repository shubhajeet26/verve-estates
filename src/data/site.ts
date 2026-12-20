import type { TeamMember, Testimonial } from '../types'

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

/** Sample contact details — not a real business. */
export const CONTACT = {
  email: 'hello@verveestates.example',
  phone: '+1 212 555 0180',
  phoneHref: 'tel:+12125550180',
  office: 'New York, USA',
  hours: 'Monday – Saturday, by appointment',
}

export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/' },
]

export const HERO_IMAGE = '1613553507747-5f8d62ad5904'
export const PHILOSOPHY_IMAGE = '1600566753376-12c8ab7fb75b'
export const PHILOSOPHY_DETAIL_IMAGE = '1600607687939-ce8a6c25118c'
export const SHOWCASE_IMAGE = '1600585153490-76fb20a32601'
export const CTA_IMAGE = '1600585154340-be6161a56a0c'
export const SCENE_FALLBACK_IMAGE = '1600585154526-990dced4db0d'

export const FEATURES = [
  { n: '01', title: 'Curated Exclusivity', text: 'Every residence is selected for its exceptional character and quality.' },
  { n: '02', title: 'Global Perspective', text: 'Access to exceptional properties in sought-after international destinations.' },
  { n: '03', title: 'Personal Guidance', text: 'A dedicated team to guide you through every step of your property journey.' },
  { n: '04', title: 'Exceptional Standards', text: 'A commitment to discretion, transparency, and outstanding service.' },
]

export const STATS = [
  { value: 250, prefix: '', suffix: '+', label: 'Exclusive Residences' },
  { value: 18, prefix: '', suffix: '', label: 'Global Destinations' },
  { value: 1.2, prefix: '$', suffix: 'B+', label: 'Property Portfolio', decimals: 1 },
  { value: 12, prefix: '', suffix: '', label: 'Years of Excellence' },
]

export const DESTINATIONS = [
  { city: 'Dubai', region: 'United Arab Emirates', image: '1512453979798-5ea266f8880c' },
  { city: 'Amalfi Coast', region: 'Italy', image: '1612698093158-e07ac200d44e' },
  { city: 'Manhattan', region: 'New York', image: '1534430480872-3498386e7856' },
  { city: 'Beverly Hills', region: 'Los Angeles', image: '1416331108676-a22ccb276e35' },
  { city: 'Malibu', region: 'California', image: '1582268611958-ebfd161ef9cf' },
  { city: 'Aspen', region: 'Colorado', image: '1600585154363-67eb9e2e2099' },
]

/** Illustrative sample testimonials — fictional clients. */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'They understood what we were looking for before we could articulate it ourselves. The process was discreet, unhurried and remarkably precise.',
    name: 'Eleanor & James W.',
    property: 'Casa Sereno',
    location: 'Amalfi Coast',
  },
  {
    quote:
      'I have bought property in four countries. Nobody has matched the calm, the candour and the sheer quality of the homes VÉRVE showed me.',
    name: 'Rashid A.',
    property: 'The Glass Pavilion',
    location: 'Dubai',
  },
  {
    quote:
      'From the first private viewing to the final signature, every detail was handled. It felt less like a transaction and more like a collaboration.',
    name: 'Claire M.',
    property: 'The Skyline Residence',
    location: 'New York',
  },
]

/** Demonstration team profiles — fictional people. */
export const TEAM: TeamMember[] = [
  {
    name: 'Isabelle Moreau',
    role: 'Founder & Principal',
    based: 'New York',
    bio: 'Former architectural journalist who founded VÉRVE to represent homes with genuine design merit.',
    photo: '1494790108377-be9c29b29330',
  },
  {
    name: 'Daniel Okafor',
    role: 'Director, International Clients',
    based: 'London',
    bio: 'Advises private clients and family offices on cross-border acquisitions.',
    photo: '1507003211169-0a1dd7228f2d',
  },
  {
    name: 'Sofia Laurent',
    role: 'Head of Curation',
    based: 'Paris',
    bio: 'Leads the selection committee that reviews every residence before it joins the collection.',
    photo: '1438761681033-6461ffad8d80',
  },
  {
    name: 'Marco Bellini',
    role: 'Senior Advisor, Mediterranean',
    based: 'Milan',
    bio: 'Specialist in coastal villas and historic restorations across Italy and the Riviera.',
    photo: '1500648767791-00dcc994a43e',
  },
]

export const VALUES = [
  {
    title: 'Discretion',
    text: 'Many of our residences are never publicly advertised. We protect the privacy of buyers and sellers alike, sharing details only with qualified, introduced clients.',
  },
  {
    title: 'Design Integrity',
    text: 'We represent homes that are well conceived and well made — architecture that will still feel relevant in thirty years, not merely fashionable today.',
  },
  {
    title: 'Transparency',
    text: 'Clear advice, honest valuations and full disclosure. We would rather lose a sale than mislead a client.',
  },
  {
    title: 'Long-Term Relationships',
    text: 'Most of our clients return, or introduce someone who does. We measure success in decades, not transactions.',
  },
]

export const BUDGETS = ['Under $2M', '$2M – $5M', '$5M – $10M', '$10M+', 'Prefer to discuss']
