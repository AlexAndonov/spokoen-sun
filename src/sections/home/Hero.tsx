import { hero, site } from '../../content/site'
import { BookButton } from '../../components/Cta'
import { PhotoPlaceholder } from '../../components/PhotoPlaceholder'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="gutter mx-auto max-w-6xl pt-6 pb-12 md:pt-16 md:pb-24">
      <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-12">
        <div className="flex min-w-0 flex-col items-start gap-5 md:gap-6 [container-type:inline-size] md:col-span-7">
          <h1 id="hero-title" className="text-display text-heading">
            {hero.headline} <span className="block">{hero.headlineEmphasis}</span>
          </h1>
          <p className="max-w-[34em] text-body">{hero.lead}</p>
          {/* data-hero-cta: докато този бутон се вижда, хедърът на телефон не показва своя (Header.tsx). */}
          <div data-hero-cta className="flex flex-col items-start gap-3">
            <BookButton placement="hero" />
            <p className="text-small text-muted">{hero.reassurance}</p>
          </div>
        </div>

        <figure className="flex w-full flex-col gap-3 md:col-span-5 md:max-w-[min(100%,calc((100svh-var(--header-h)-12rem)*0.8),22rem)] md:justify-self-end">
          <PhotoPlaceholder
            alt={`Портрет на ${site.consultantName}`}
            caption="Консултантът у дома, естествена светлина"
            className="aspect-[4/3] md:aspect-[4/5]"
          />
          <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2 text-small text-muted">
            <span>
              <span className="font-semibold text-ink">{site.consultantName}</span> · {site.credential}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
