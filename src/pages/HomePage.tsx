import { Hero } from '../components/home/Hero'
import { Philosophy } from '../components/home/Philosophy'
import { FeaturedProperties } from '../components/home/FeaturedProperties'
import { Showcase } from '../components/home/Showcase'
import { WhyVerve } from '../components/home/WhyVerve'
import { Destinations } from '../components/home/Destinations'
import { PavilionStudy } from '../components/home/PavilionStudy'
import { Stats } from '../components/home/Stats'
import { Testimonials } from '../components/home/Testimonials'
import { FinalCTA } from '../components/home/FinalCTA'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function HomePage() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Philosophy />
      <FeaturedProperties />
      <Showcase />
      <WhyVerve />
      <Stats />
      <Destinations />
      <PavilionStudy />
      <Testimonials />
      <FinalCTA />
    </>
  )
}
