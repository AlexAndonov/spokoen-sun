import { Hero } from '../sections/home/Hero'
import { About } from '../sections/home/About'
import { Services } from '../sections/home/Services'
import { Testimonials } from '../sections/home/Testimonials'

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Testimonials />
    </>
  )
}
