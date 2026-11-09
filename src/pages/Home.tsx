import { useRef } from 'react'
import { BookButton } from '../components/Cta'
import { StickyBar, useStickyBar } from '../components/StickyBookBar'
import { Hero } from '../sections/home/Hero'
import { SoundFamiliar } from '../sections/home/SoundFamiliar'
import { HowItWorks } from '../sections/home/HowItWorks'
import { Services } from '../sections/home/Services'
import { About } from '../sections/home/About'
import { Testimonials } from '../sections/home/Testimonials'
import { FreeGuide } from '../sections/home/FreeGuide'
import { HomeFaq } from '../sections/home/HomeFaq'
import { Book } from '../sections/home/Book'

/* Section order follows the brief. */
export function Home() {
  const heroCta = useRef<HTMLDivElement>(null)
  const book = useRef<HTMLElement>(null)
  const showBar = useStickyBar(heroCta, book)

  return (
    <>
      <Hero ctaRef={heroCta} />
      <SoundFamiliar />
      <HowItWorks />
      <Services />
      <About />
      <Testimonials />
      <FreeGuide />
      <HomeFaq />
      <Book sectionRef={book} />

      {/* Phones only: reachable by thumb once the hero button has scrolled away. The header button hides on phones here. */}
      <StickyBar show={showBar}>
        <p className="min-w-0 text-small leading-tight">
          <span className="block font-semibold text-ink">20 минути по видео</span>
          <span className="text-muted">Без ангажимент.</span>
        </p>
        {/* Small size leaves room for the longer Bulgarian text beside it. */}
        <BookButton placement="home-sticky" size="sm" className="shrink-0" />
      </StickyBar>
    </>
  )
}
