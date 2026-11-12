import { useId, useState, type RefObject } from 'react'
import { useSearchParams } from 'react-router'
import { getService, services } from '../../content/site'
import { ExampleTag } from '../../components/ExampleTag'

const NOT_SURE = 'not-sure'

/**
  Final section: the scheduler embed. The service arrives via `?service=` (the only thing
  that ever travels in a URL) and can be changed here; the change stays in local state.
*/
export function Book({ sectionRef }: { sectionRef?: RefObject<HTMLElement | null> }) {
  const [params] = useSearchParams()
  const fromUrl = getService(params.get('service') ?? undefined)?.slug ?? NOT_SURE
  const [choice, setChoice] = useState<string>(fromUrl)
  const [lastFromUrl, setLastFromUrl] = useState(fromUrl)
  if (fromUrl !== lastFromUrl) {
    setLastFromUrl(fromUrl)
    setChoice(fromUrl)
  }
  const id = useId()
  const selected = getService(choice)

  const options = [...services.map((s) => ({ value: s.slug, label: s.ageRange })), { value: NOT_SURE, label: 'Още не знам' }]

  return (
    <section ref={sectionRef} id="razgovor" aria-labelledby="book-title" className="bg-surface">
      <div className="gutter mx-auto grid max-w-6xl gap-10 py-16 md:grid-cols-12 md:gap-12 md:py-24">
        <div className="flex flex-col items-start gap-5 md:col-span-5">
          <h2 id="book-title" className="text-h2">
            Запазете безплатен разговор
          </h2>
          <p className="max-w-[30em]">
            Двайсет минути по видео, за да поговорим как изглеждат нощите и дали мога да помогна. Без ангажимент и без
            натиск да записвате каквото и да е след това.
          </p>

          <fieldset className="flex w-full flex-col gap-3">
            <legend className="mb-3 text-small font-semibold">За какво искате да поговорим?</legend>
            {options.map((o) => (
              <label
                key={o.value}
                htmlFor={`${id}-${o.value}`}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-hairline bg-card px-4 py-2 has-checked:border-link has-checked:bg-accent-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-link"
              >
                <input
                  id={`${id}-${o.value}`}
                  type="radio"
                  name={`${id}-service`}
                  value={o.value}
                  checked={choice === o.value}
                  onChange={() => setChoice(o.value)}
                  className="size-4 shrink-0 accent-[var(--link)] focus-visible:outline-none"
                />
                <span>{o.label}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className="flex min-w-0 flex-col gap-3 md:col-span-7">
          {/* Replace with the client's Cal.com, Calendly or Acuity embed, prefilled with `choice`. */}
          <div className="grid min-h-96 w-full place-items-center rounded-md border border-dashed border-placeholder-edge bg-card p-6 text-center md:min-h-[32rem]">
            <div className="flex max-w-[24em] flex-col items-center gap-3">
              <ExampleTag>Място за календара</ExampleTag>
              <p className="text-muted">
                Тук се отваря календарът за записване (Cal.com, Calendly или Acuity), във вашата часова зона
                {selected ? (
                  <>
                    , с предварително избрано <span className="font-semibold text-ink">„{selected.ageRange}“</span>.
                  </>
                ) : (
                  '.'
                )}
              </p>
            </div>
          </div>
          <p className="text-small text-muted">Без ангажимент.</p>
        </div>
      </div>
    </section>
  )
}
