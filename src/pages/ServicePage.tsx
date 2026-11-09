import { useRef, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { formatPrice, services, getService, site, stepsAfterBooking, type Service } from '../content/site'
import { BookButton } from '../components/Cta'
import { ExampleTag } from '../components/ExampleTag'
import { ExampleTestimonial } from '../components/ExampleTestimonial'
import { Faq } from '../components/Faq'
import { PhotoPlaceholder } from '../components/PhotoPlaceholder'
import { StickyBar, useStickyBar } from '../components/StickyBookBar'
import { NotFound } from './NotFound'

export function ServicePage() {
  const service = getService(useParams().slug)
  if (!service) return <NotFound />
  // Keyed so moving between services resets the sticky bar state.
  return <ServiceDetail key={service.slug} service={service} />
}

function ServiceDetail({ service }: { service: Service }) {
  const heroCta = useRef<HTMLDivElement>(null)
  const finalCta = useRef<HTMLElement>(null)
  const showBar = useStickyBar(heroCta, finalCta)
  const others = services.filter((s) => s.slug !== service.slug)

  return (
    <>
      <title>{`${service.audience} | ${site.brandName}`}</title>
      <meta name="description" content={service.intro} />

      <section aria-labelledby="service-title" className="gutter mx-auto max-w-6xl pt-6 pb-16 md:pt-10 md:pb-24">
        <Link to="/#uslugi" className="inline-flex min-h-11 items-center text-small font-semibold">
          <span aria-hidden="true">←</span> Всички услуги
        </Link>

        <div className="mt-6 grid gap-10 md:mt-8 md:grid-cols-12 md:gap-12">
          <div className="flex min-w-0 flex-col items-start gap-6 md:col-span-7">
            <h1 id="service-title" className="text-h1 text-heading">
              {service.audience}
            </h1>
            <p className="max-w-[34em]">{service.intro}</p>
            <p className="max-w-[34em]">
              <strong className="font-semibold">Подходящо, ако</strong> {service.bestIf}
            </p>
            <PriceLine service={service} />
            <div ref={heroCta} className="flex flex-col items-start gap-3">
              <BookButton placement="service-hero" service={service.slug} />
              <p className="text-small text-muted">Без ангажимент.</p>
            </div>
            <ExampleTestimonial className="mt-4 max-w-[30em]" />
          </div>

          <div className="md:col-span-5">
            <PhotoPlaceholder
              alt={service.photoCaption}
              caption={service.photoCaption}
              className="aspect-[4/3] md:aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      <SplitSection id="helps" title="С какво помага">
        <ul className="flex flex-col">
          {service.benefits.map((b) => (
            <li key={b.lead} className="border-t border-hairline py-5 first:border-t-0 first:pt-0">
              <p className="font-display text-[1.25rem] leading-snug [font-variation-settings:'SOFT'_60]">
                <span className="font-semibold">{b.lead}</span> {b.rest}
              </p>
              <p className="mt-1 max-w-[34em] text-muted">{b.detail}</p>
            </li>
          ))}
        </ul>
      </SplitSection>

      <SplitSection id="included" title="Какво включва" tag="Примерно съдържание на пакета">
        <ul className="flex flex-col gap-4">
          {service.included.map((item) => (
            <li key={item} className="flex gap-4">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-1 shrink-0 text-link">
                <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </SplitSection>

      <SplitSection id="after-booking" title="Какво следва, след като запишете час" tag="Примерен процес">
        <ol className="flex flex-col gap-8">
          {stepsAfterBooking(service).map((step, i) => (
            <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
              <span aria-hidden="true" className="font-display text-h3 leading-none text-link">
                {i + 1}
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[1.25rem] leading-snug">{step.title}</h3>
                <p className="max-w-[34em] text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </SplitSection>

      <SplitSection id="questions" title="Въпроси за този пакет">
        <Faq items={service.faq} />
      </SplitSection>

      <SplitSection id="other-services" title="Не е точно вашата ситуация?">
        <ul className="flex flex-col">
          {others.map((s) => (
            <li key={s.slug} className="border-t border-hairline first:border-t-0">
              <Link to={`/uslugi/${s.slug}`} className="group flex flex-col gap-1 py-5 text-ink no-underline">
                <span className="font-display text-[1.25rem] text-link underline decoration-1 underline-offset-[3px] [font-variation-settings:'SOFT'_60] group-hover:decoration-2">
                  {s.audience}
                </span>
                <span className="text-muted">Подходящо, ако {s.bestIf}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-muted">Не сте сигурни? Започнете с безплатен разговор и заедно ще видим какво е подходящо.</p>
      </SplitSection>

      <section ref={finalCta} aria-labelledby="final-cta-title" className="bg-surface">
        <div className="gutter mx-auto flex max-w-6xl flex-col items-start gap-5 py-16 md:py-24">
          <h2 id="final-cta-title" className="text-h2">
            Първо да поговорим
          </h2>
          <p className="max-w-[34em]">
            Безплатният разговор е най-лесният начин да разберете дали този пакет е подходящ за семейството ви. Ако не
            е, ще ви кажа.
          </p>
          <BookButton placement="service-final" service={service.slug} />
          <p className="text-small text-muted">Без ангажимент.</p>
        </div>
      </section>

      <StickyBar show={showBar}>
        <p className="min-w-0 text-small leading-tight">
          <span className="block truncate font-semibold text-ink">{service.ageRange}</span>
          <span className="text-muted">От {formatPrice(service.priceFrom)} · пример</span>
        </p>
        <BookButton placement="service-sticky" service={service.slug} size="sm" className="shrink-0" />
      </StickyBar>
    </>
  )
}

function PriceLine({ service }: { service: Service }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-muted">
      <span>
        От <span className="font-semibold text-ink">{formatPrice(service.priceFrom)}</span> · {service.priceNote}
      </span>
      <ExampleTag>Примерна цена</ExampleTag>
    </p>
  )
}

/** Heading on the left, content on the right on desktop; stacked on mobile. */
function SplitSection({ id, title, tag, children }: { id: string; title: string; tag?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-hairline">
      <div className="gutter mx-auto grid max-w-6xl gap-8 py-16 md:grid-cols-12 md:gap-12 md:py-20">
        <div className="flex flex-col items-start gap-3 md:col-span-4">
          <h2 id={`${id}-title`} className="text-h2">
            {title}
          </h2>
          {tag && <ExampleTag>{tag}</ExampleTag>}
        </div>
        <div className="min-w-0 md:col-span-8 md:pt-2">{children}</div>
      </div>
    </section>
  )
}
