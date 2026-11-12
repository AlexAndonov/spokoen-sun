import { Link } from 'react-router'
import { formatPrice, services, type Benefit } from '../../content/site'
import { ExampleTag } from '../../components/ExampleTag'

/** Short on purpose: the eye should get the point in a second. The bold lead is the scan anchor. */
function Benefits({ items }: { items: Benefit[] }) {
  return (
    <ul className="flex flex-col gap-3 text-[1.0625rem] leading-snug">
      {items.map((b) => (
        <li key={b.lead} className="flex gap-3">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-0.5 shrink-0 text-link">
            <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-balance">
            <strong className="font-semibold text-ink">{b.lead}</strong> {b.rest}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Reads the same `services` list as the service pages. The brief allows at most 3. */
export function Services() {
  return (
    <section id="uslugi" aria-labelledby="services-title" className="border-t border-hairline">
      <div className="gutter mx-auto flex max-w-6xl flex-col gap-12 py-16 md:py-24">
        <div className="flex max-w-[36em] flex-col gap-4">
          <h2 id="services-title" className="text-h2">
            Как мога да помогна
          </h2>
          <p className="text-muted">Три пакета, всеки съобразен с възрастта на детето.</p>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {services.slice(0, 3).map((s) => (
            <li key={s.slug} className="flex flex-col gap-5 rounded-md border border-hairline bg-card p-6 md:p-7">
              <h3 className="text-h3">{s.audience}</h3>
              <p>
                <strong className="font-semibold">Подходящо, ако</strong> {s.bestIf}
              </p>

              <div className="border-t border-hairline pt-5">
                <Benefits items={s.benefits} />
              </div>

              <div className="mt-auto flex flex-col items-start gap-2 border-t border-hairline pt-5">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-muted">
                  <span>
                    От <span className="font-semibold text-ink">{formatPrice(s.priceFrom)}</span> · {s.priceNote}
                  </span>
                  <ExampleTag>Примерна цена</ExampleTag>
                </p>
                <Link to={`/uslugi/${s.slug}`} className="inline-flex min-h-11 items-center font-semibold">
                  Вижте какво включва<span className="sr-only">: {s.audience}</span>
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
          <p>Не знаете кой е за вас?</p>
          <div className="flex flex-wrap gap-x-6">
            <Link to="/#razgovor" className="inline-flex min-h-11 items-center">
              Започнете с безплатен разговор
            </Link>
            <Link to="/vaprosnik" className="inline-flex min-h-11 items-center">
              Отговорете на 4 кратки въпроса
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
