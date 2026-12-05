import { offers } from '../../content/site'
import { BookButton } from '../../components/Cta'
import { Swoosh } from '../../components/Swoosh'

// Точките са горчичните от „sun“ в логото, същите като в примерния разговор в „Моят подход“.
function DotList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-snug">
          <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-sun" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function ListTitle({ children }: { children: string }) {
  return <h4 className="mb-3 font-display text-[1.1875rem] font-bold">{children}</h4>
}

export function Services() {
  const { main, single } = offers
  return (
    <section id="uslugi" aria-labelledby="services-title" className="bg-surface">
      <div className="gutter mx-auto flex max-w-6xl flex-col gap-10 py-16 md:gap-12 md:py-24">
        <h2 id="services-title" className="text-h2">
          {offers.title}
        </h2>

        <ul className="grid gap-6 md:grid-cols-12 md:items-stretch">
          <li className="flex flex-col rounded-md border border-hairline bg-card p-6 md:col-span-7 md:p-10">
            <h3 className="text-h2">{main.name}</h3>
            <Swoosh className="mt-3 w-36 md:w-44" />
            <p className="mt-5 max-w-[30em]">{main.forText}</p>

            <div className="mt-8">
              <ListTitle>{main.includesTitle}</ListTitle>
              <p className="mb-3 text-muted">{main.includesLead}</p>
              <DotList items={main.includes} />
            </div>

            <div className="mt-auto flex flex-col gap-4 pt-10">
              <p className="text-small text-muted">{main.note}</p>
              <BookButton placement="services-main" className="w-full sm:w-auto sm:self-start">
                {main.cta}
              </BookButton>
            </div>
          </li>

          <li className="flex flex-col rounded-md border border-hairline bg-card p-6 md:col-span-5 md:p-8">
            <h3 className="text-h3 font-bold">{single.name}</h3>
            <p className="mt-2 text-small text-muted">{single.facts.join(' · ')}</p>

            <div className="mt-8">
              <ListTitle>{single.coversTitle}</ListTitle>
              <DotList items={single.covers} />
            </div>

            <div className="mt-6">
              <ListTitle>{single.includesTitle}</ListTitle>
              <DotList items={single.includes} />
            </div>

            <div className="mt-auto pt-10">
              <BookButton placement="services-single" className="w-full sm:w-auto">
                {single.cta}
              </BookButton>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}
