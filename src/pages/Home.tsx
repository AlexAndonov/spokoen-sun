import { Hero } from '../sections/home/Hero'
import { About } from '../sections/home/About'
import { Hook } from '../sections/home/Hook'
import { Approach } from '../sections/home/Approach'
import { HowIWork } from '../sections/home/HowIWork'
import { Services } from '../sections/home/Services'
import { Testimonials } from '../sections/home/Testimonials'
import { FinalCta } from '../sections/home/FinalCta'

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Hook />
      <Approach />
      <HowIWork />
      <Services />
      <Testimonials />
      <FinalCta />
    </>
  )
}
