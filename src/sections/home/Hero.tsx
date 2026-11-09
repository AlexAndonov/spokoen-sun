import type { RefObject } from 'react'
import { hero, site } from '../../content/site'
import { BookButton, QuizLink } from '../../components/Cta'
import { ExampleTag } from '../../components/ExampleTag'
import { PhotoPlaceholder } from '../../components/PhotoPlaceholder'

export function Hero({ ctaRef }: { ctaRef: RefObject<HTMLDivElement | null> }) {
  return (
    <section aria-labelledby="hero-title" className="gutter mx-auto max-w-6xl pt-8 pb-16 md:pt-16 md:pb-24">
      <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-12">
        <div className="flex min-w-0 flex-col items-start gap-6 [container-type:inline-size] md:col-span-7 md:pb-6">
          <h1 id="hero-title" className="text-display text-heading">
            {hero.headline} <span className="soft-italic block">{hero.headlineEmphasis}</span>
          </h1>
          <p className="max-w-[34em] text-body">{hero.lead}</p>
          <div ref={ctaRef} className="flex flex-col items-start gap-3">
            <BookButton placement="hero" />
            <p className="text-small text-muted">{hero.reassurance}</p>
          </div>
          <QuizLink className="mt-2" />
        </div>

        <figure className="flex flex-col gap-3 md:col-span-5">
          <PhotoPlaceholder
            alt={`Портрет на ${site.consultantName}`}
            caption="Консултантът у дома, естествена светлина"
            className="aspect-[4/3] md:aspect-[4/5]"
          />
          <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2 text-small text-muted">
            <span>
              <span className="font-semibold text-ink">{site.consultantName}</span> · {site.credential}
            </span>
            <ExampleTag>Примерна квалификация</ExampleTag>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
