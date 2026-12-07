import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { features, testimonials } from '../../content/site'

type Item = (typeof testimonials)[number]

// Отзивите в движеща се лента. Всяка карта започва с едно изречение от самия отзив (едро, серифно),
// под него е целият отзив, съкратен до няколко реда, и „Прочети целия отзив“, ако не се събира.
// Картите се редуват в бяло и топло бяло, а звездичките в горчично дават цвят.
// На телефон лентата се движи сама, но може и да се плъзга с пръст (useTouchMarquee).

const tones = ['bg-card', 'bg-surface']

// На сензорен екран лентата е обикновен хоризонтален скрол, който се придвижва сам по малко.
// Щом човек плъзне с пръст, автоматичното движение спира и продължава 2 секунди след като скролът утихне.
// Съдържанието е два пъти (оригинал + копие), затова при стигане на края скролът се връща незабележимо с една група назад.
function useTouchMarquee(
  marqueeRef: RefObject<HTMLDivElement | null>,
  groupRef: RefObject<HTMLUListElement | null>,
  secondsPerLoop: number,
  stopped: boolean,
) {
  const [manual, setManual] = useState(false)
  const stoppedRef = useRef(stopped)
  stoppedRef.current = stopped

  useEffect(() => {
    const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!touch || reduce) return
    setManual(true)
  }, [])

  useEffect(() => {
    const el = marqueeRef.current
    const group = groupRef.current
    if (!manual || !el || !group) return

    let pos = el.scrollLeft
    let last = performance.now()
    let lastUser = 0
    let touching = false
    let frame = 0

    const loopWidth = () => group.offsetWidth
    const wrap = () => {
      const w = loopWidth()
      if (w > 0 && el.scrollLeft >= w) el.scrollLeft -= w
    }

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100)
      last = now
      const idle = !touching && now - lastUser > 2000
      if (idle && !stoppedRef.current) {
        pos += (loopWidth() / (secondsPerLoop * 1000)) * dt
        if (pos >= loopWidth()) pos -= loopWidth()
        el.scrollLeft = pos
      } else {
        pos = el.scrollLeft
      }
      frame = requestAnimationFrame(tick)
    }

    const onTouchStart = () => {
      touching = true
      lastUser = performance.now()
    }
    const onTouchEnd = () => {
      touching = false
      lastUser = performance.now()
    }
    const onScroll = () => {
      if (touching || performance.now() - lastUser < 2000) {
        lastUser = performance.now()
        wrap()
        pos = el.scrollLeft
      }
    }

    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchend', onTouchEnd, { passive: true })
    el.addEventListener('touchcancel', onTouchEnd, { passive: true })
    el.addEventListener('scroll', onScroll, { passive: true })
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchend', onTouchEnd)
      el.removeEventListener('touchcancel', onTouchEnd)
      el.removeEventListener('scroll', onScroll)
    }
  }, [manual, marqueeRef, groupRef, secondsPerLoop])

  return manual
}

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

function Stars() {
  return (
    <span aria-hidden="true" className="flex gap-1 text-star">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-4" fill="currentColor">
          <path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.42 5.06 17.01 6 11.51l-4-3.9 5.53-.8L10 1.8z" />
        </svg>
      ))}
    </span>
  )
}

function Card({ t, index, onOpen, copy = false }: { t: Item; index: number; onOpen: (t: Item) => void; copy?: boolean }) {
  const [textRef, isLong] = useIsClamped<HTMLParagraphElement>()
  // По-дългите акценти получават по-широка карта, за да не се трупат в тясна колона.
  const width = t.highlight.length > 48 ? 'w-[min(23rem,84vw)]' : 'w-[min(19rem,78vw)]'
  // Ако акцентът е цяло изречение, малкият текст под него го пропуска, за да не се чете два пъти.
  const rest = /[.!?]$/.test(t.highlight) ? t.quote.replace(t.highlight, '').replace(/\s{2,}/g, ' ').trim() : t.quote
  return (
    <figure className={`flex h-full flex-col rounded-[1.25rem] border border-hairline p-6 ${tones[index % tones.length]} ${width}`}>
      <Stars />
      <blockquote className="mt-5 flex flex-col gap-3">
        <p className={`font-display leading-snug text-heading ${t.highlight.length > 100 ? 'text-[1.125rem] md:text-[1.25rem]' : 'text-[1.25rem] md:text-[1.375rem]'}`}>„{t.highlight}“</p>
        <p ref={textRef} className="line-clamp-3 text-small text-ink">
          {rest}
        </p>
      </blockquote>
      <div className="mt-auto flex flex-col items-start pt-2">
        {isLong && (
          <button
            type="button"
            onClick={() => onOpen(t)}
            tabIndex={copy ? -1 : undefined}
            className="inline-flex min-h-11 items-center text-small font-semibold text-link hover:underline"
          >
            Прочети целия отзив<span className="sr-only"> от {t.name}</span>
          </button>
        )}
        <figcaption className="mt-1 w-full border-t border-hairline pt-3 text-small font-semibold text-heading">{t.name}</figcaption>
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
      className="review-dialog m-auto w-[min(36rem,calc(100vw-2rem))] rounded-[1.25rem] border border-hairline bg-card p-0 text-ink"
    >
      {item && (
        <div className="flex max-h-[85dvh] flex-col gap-5 overflow-y-auto p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-3 pt-2">
              <Stars />
              <p id="review-dialog-name" className="text-small font-semibold">
                {item.name}
              </p>
            </div>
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
  const marqueeRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLUListElement>(null)
  const secondsPerLoop = testimonials.length * 9
  const manual = useTouchMarquee(marqueeRef, groupRef, secondsPerLoop, paused || open !== null)
  if (!features.testimonials) return null

  return (
    <section id="otzivi" aria-labelledby="testimonials-title" className="border-t border-hairline bg-bg py-12 md:py-24">
      <div className="gutter mx-auto flex max-w-6xl flex-col items-center">
        <h2 id="testimonials-title" className="text-center text-h1 font-semibold">
          Отзиви от родители
        </h2>
      </div>

      {/* На телефон (data-manual) лентата се плъзга и с пръст; движението е в useTouchMarquee, не в CSS. */}
      <div
        ref={marqueeRef}
        className="marquee mt-8 md:mt-12"
        data-paused={paused || open !== null || undefined}
        data-manual={manual || undefined}
      >
        <div className="marquee-track" style={{ ['--marquee-duration' as string]: `${secondsPerLoop}s` }}>
          <ul ref={groupRef} className="marquee-group">
            {testimonials.map((t, i) => (
              <li key={t.name}>
                <Card t={t} index={i} onOpen={setOpen} />
              </li>
            ))}
          </ul>
          <ul className="marquee-group marquee-copy" aria-hidden="true">
            {testimonials.map((t, i) => (
              <li key={t.name}>
                <Card t={t} index={i} onOpen={setOpen} copy />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Спирането на лентата е нужно за достъпност, но е тихо: малко, под лентата. */}
      <div className="mt-3 flex justify-center">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="marquee-toggle inline-flex min-h-11 items-center gap-2 px-3 text-label text-muted hover:text-ink"
        >
          <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
            {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />}
          </svg>
          {paused ? 'Пусни лентата' : 'Спри лентата'}
        </button>
      </div>

      <ReviewDialog item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
