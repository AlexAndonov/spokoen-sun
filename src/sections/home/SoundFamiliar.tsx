import { soundFamiliar } from '../../content/site'

/**
  The sleep log: a parent's own record of the day and night, one timestamped line at a time.
  This is the site's signature device. The sentences are unchanged; the times frame them.
*/
export function SoundFamiliar() {
  return (
    <section aria-labelledby="familiar-title" className="bg-surface">
      <div className="gutter mx-auto grid max-w-6xl gap-10 py-16 md:grid-cols-12 md:gap-12 md:py-24">
        <div className="flex flex-col gap-4 md:sticky md:top-[calc(var(--header-h)+2rem)] md:col-span-4 md:self-start">
          <h2 id="familiar-title" className="text-h2">
            {soundFamiliar.title}
          </h2>
          <p className="text-muted">{soundFamiliar.intro}</p>
        </div>

        <div className="flex min-w-0 flex-col gap-10 md:col-span-8">
          <ol className="border-b border-hairline" data-log>
            {soundFamiliar.situations.map((s) => (
              <li
                key={s.at}
                data-log-row
                className="grid grid-cols-[5.25rem_1fr] items-baseline gap-x-4 border-t border-hairline py-5 md:grid-cols-[8.5rem_1fr] md:gap-x-8 md:py-7"
              >
                <time
                  dateTime={s.at}
                  className="font-display text-[1.5rem] leading-none text-link tabular-nums [font-variation-settings:'SOFT'_60] md:text-h2"
                >
                  {s.time}
                </time>
                <p className="font-display text-[1.1875rem] leading-snug [font-variation-settings:'SOFT'_60] md:text-[1.375rem]">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
          <p className="soft-italic max-w-[34em] font-display text-[1.1875rem] leading-snug">{soundFamiliar.closing}</p>
        </div>
      </div>
    </section>
  )
}
