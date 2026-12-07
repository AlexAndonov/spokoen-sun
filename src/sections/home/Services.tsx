import { Fragment } from 'react'
import { offers } from '../../content/site'
import { BookButton } from '../../components/Cta'

// Точките са горчичните от „sun“ в логото, същите като в примерния разговор в „Моят подход“.
function DotList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-snug font-[450] text-heading">
          <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-sun" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-surface px-3 py-1 text-small font-semibold">
          {item}
        </li>
      ))}
    </ul>
  )
}

// Кратките факти под заглавието; всеки факт стои цял на един ред, пренася се само между фактите.
function Facts({ items }: { items: string[] }) {
  return (
    <p className="mt-4 font-semibold">
      {items.map((item, i) => (
        <Fragment key={item}>
          {i > 0 && ' · '}
          <span className="whitespace-nowrap">{item}</span>
        </Fragment>
      ))}
    </p>
  )
}

function ListTitle({ children }: { children: string }) {
  return <h4 className="mb-3 font-display text-[1.1875rem] font-bold">{children}</h4>
}

export function Services() {
  const { main, single } = offers
  return (
    <section id="uslugi" aria-labelledby="services-title" className="bg-surface">
      <div className="gutter mx-auto flex max-w-6xl flex-col gap-8 py-12 md:gap-12 md:py-24">
        <h2 id="services-title" className="text-center text-h1 font-semibold">
          {offers.title}
        </h2>

        {/* Заоблянето е като на картите в „Как протича работата“, за да изглеждат двете секции от едно семейство. */}
        <ul className="grid gap-5 md:grid-cols-2 md:gap-6 md:items-stretch">
          <li className="flex flex-col rounded-[1.25rem] border border-hairline bg-card p-5 md:p-8">
            <h3 className="text-h2">{main.name}</h3>
            <Facts items={main.facts} />
            <div className="mt-6 md:mt-8">
              <ListTitle>{main.fitsTitle}</ListTitle>
              <Chips items={main.fits} />
            </div>

            <div className="mt-6 md:mt-8">
              <ListTitle>{main.includesTitle}</ListTitle>
              <DotList items={main.includes} />
            </div>

            <div className="mt-auto pt-6 md:pt-8">
              <a
                href="#kak-rabotya"
                className="inline-flex min-h-11 items-center gap-1 text-small font-semibold text-link hover:underline"
              >
                {main.processLink}
                <span aria-hidden="true">↑</span>
              </a>
            </div>
          </li>

          <li className="flex flex-col rounded-[1.25rem] border border-hairline bg-card p-5 md:p-8">
            {/* Заглавието е в същия стил като на карта 1. Радостина иска ясно да се вижда, че е еднократна среща,
                затова фактите са на отделен ред веднага под него. */}
            <h3 className="text-h2">{single.name}</h3>
            <Facts items={single.facts} />

            <div className="mt-6 md:mt-8">
              <ListTitle>{single.fitsTitle}</ListTitle>
              <Chips items={single.fits} />
            </div>

            <div className="mt-6 md:mt-8">
              <ListTitle>{single.coversTitle}</ListTitle>
              <DotList items={single.covers} />
            </div>

            <div className="mt-6 md:mt-8">
              <ListTitle>{single.includesTitle}</ListTitle>
              <DotList items={single.includes} />
            </div>
          </li>
        </ul>

        {/* И двете услуги започват с безплатния разговор, затова бутонът е един, под картите. */}
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="max-w-[34em] text-pretty text-muted">{offers.note}</p>
          <BookButton placement="services" size="lg" className="w-full sm:w-auto">
            {offers.cta}
          </BookButton>
        </div>
      </div>
    </section>
  )
}
