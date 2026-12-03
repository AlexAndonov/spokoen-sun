import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { features, testimonials } from '../../content/site'

type Item = (typeof testimonials)[number]

function useIsClamped<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [clamped, setClamped] = useState(false)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => setClamped(el.scrollHeight > el.clientHeight + 1)
    check()
    const observer = new ResizeObserver(check)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, clamped] as const
}

function Card({ t, onOpen, copy = false }: { t: Item; onOpen: (t: Item) => void; copy?: boolean }) {
  const [quoteRef, isLong] = useIsClamped<HTMLQuoteElement>()
  return (
    <figure className="flex h-[19rem] w-[min(20rem,78vw)] flex-col gap-4 rounded-md border border-hairline bg-card p-6">
      <blockquote ref={quoteRef} className="line-clamp-6 font-display text-[1.0625rem] leading-relaxed text-ink">
        „{t.quote}“
      </blockquote>
      <div className="mt-auto flex flex-col items-start gap-1">
        {isLong && (
          <button
            type="button"
            onClick={() => onOpen(t)}
            tabIndex={copy ? -1 : undefined}
            className="inline-flex min-h-11 items-center text-small font-semibold text-link hover:underline"
          >
            Прочети още<span className="sr-only">: отзив от {t.name}</span>
          </button>
        )}
        <figcaption className="w-full border-t border-hairline pt-3 text-small font-semibold text-ink">{t.name}</figcaption>
      </div>
    </figure>
  )
}

function ReviewDialog({ item, onClose }: { item: Item | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (item && !dialog.open) dialog.showModal()
    if (!item && dialog.open) dialog.close()
  }, [item])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      aria-labelledby="review-dialog-name"
      className="review-dialog m-auto w-[min(36rem,calc(100vw-2rem))] rounded-md border border-hairline bg-card p-0 text-ink"
    >
      {item && (
        <div className="flex max-h-[85dvh] flex-col gap-5 overflow-y-auto p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <p id="review-dialog-name" className="pt-2 text-small font-semibold">
              {item.name}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Затвори"
              className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-surface"
            >
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <blockquote className="font-display text-[1.1875rem] leading-relaxed">„{item.quote}“</blockquote>
        </div>
      )}
    </dialog>
  )
}

export function Testimonials() {
  const [paused, setPaused] = useState(false)
  const [open, setOpen] = useState<Item | null>(null)
  if (!features.testimonials) return null

  return (
    <section id="otzivi" aria-labelledby="testimonials-title" className="border-t border-hairline bg-surface py-16 md:py-24">
      <div className="gutter mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4">
        <h2 id="testimonials-title" className="text-h2">
          Какво казват семействата
        </h2>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="marquee-toggle inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline px-4 text-small font-medium text-ink hover:border-ink"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
            {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />}
          </svg>
          {paused ? 'Пусни лентата' : 'Спри лентата'}
        </button>
      </div>

      <div className="marquee mt-10 md:mt-12" data-paused={paused || open !== null || undefined}>
        <div className="marquee-track" style={{ ['--marquee-duration' as string]: `${testimonials.length * 8}s` }}>
          <ul className="marquee-group">
            {testimonials.map((t) => (
              <li key={t.name}>
                <Card t={t} onOpen={setOpen} />
              </li>
            ))}
          </ul>
          <ul className="marquee-group marquee-copy" aria-hidden="true">
            {testimonials.map((t) => (
              <li key={t.name}>
                <Card t={t} onOpen={setOpen} copy />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ReviewDialog item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
