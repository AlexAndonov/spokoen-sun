import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { approach, bookingLabel } from '../../content/site'
import { BookButton } from '../../components/Cta'

const n = approach.notification
// Иконите на ползите, в реда им в site.ts: календар с отметка (стъпките за деня) и човек (някой до вас).
const benefitIcons = [
  <>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4M9 15l2 2 4-4" />
  </>,
  <>
    <circle cx="12" cy="8" r="3.75" />
    <path d="M4.5 20.5c.8-3.9 3.8-6.25 7.5-6.25s6.7 2.35 7.5 6.25" />
  </>,
]

const blockTitle = 'font-display text-[clamp(1.625rem,1.3rem+1.2vw,2.125rem)] leading-[1.15] text-heading'

// Показва децата си (data-shown) веднъж, когато влязат в екрана. Анимациите са в index.css (.phone-notification, .plan-check).
function Reveal({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShown(true)
        observer.disconnect()
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} data-shown={shown ? '' : undefined} className={className}>
      {children}
    </div>
  )
}

// Телефон, нарисуван с CSS: светъл заключен екран с едно известие от Viber.
function Phone() {
  return (
    <Reveal className="relative mx-auto w-[min(17rem,72vw)] md:w-[19rem]">
      {/* Мек слънчев ореол зад телефона, от цвета на слънцето в логото. */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-1/2 top-[-10%] bottom-0 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--sun)_30%,transparent),transparent)]"
      />
      <div className="relative aspect-[9/17] rounded-[2.75rem] bg-[#1C1917] p-2.5 shadow-[0_30px_60px_-30px_rgb(42_37_34/0.55)]">
        <div className="relative h-full overflow-hidden rounded-[2.25rem] bg-[#FBFAF8] text-[#1C1917]">
          <span aria-hidden="true" className="absolute top-2.5 left-1/2 h-6 w-24 -translate-x-1/2 rounded-full bg-[#1C1917]" />

          <div aria-hidden="true" className="pt-16 text-center">
            <p className="text-small text-[#1C1917]/60">{n.date}</p>
            <p className="font-display text-[4rem] leading-none font-light tabular-nums">{n.clock}</p>
          </div>

          <div className="phone-notification absolute inset-x-3 top-[46%] rounded-[1.25rem] border border-[#1C1917]/8 bg-[#EFECE8] p-3 shadow-[0_8px_20px_-12px_rgb(28_25_23/0.35)]">
            <div className="flex items-center gap-2 text-[0.75rem] text-[#1C1917]/60">
              <span aria-hidden="true" className="grid size-5 place-items-center rounded-[0.35rem] bg-[#7360F2]">
                <svg viewBox="0 0 16 16" className="size-3 text-white" fill="currentColor">
                  <path d="M8 1.5c-3.6 0-6.5 2.4-6.5 5.6 0 1.8.9 3.3 2.4 4.4v2.9l2.7-1.6c.5.1.9.1 1.4.1 3.6 0 6.5-2.5 6.5-5.8S11.6 1.5 8 1.5Z" />
                </svg>
              </span>
              <span className="font-semibold tracking-wide uppercase">{n.app}</span>
              <span className="ml-auto">{n.time}</span>
            </div>
            <p className="mt-1.5 text-small font-semibold">{n.name}</p>
            <p className="text-small">{n.text}</p>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

// Лист „Вашият план“: нещата, към които се нагажда планът, се отмятат едно по едно.
function PlanSheet() {
  const { title, factors } = approach.plan.sheet
  return (
    <Reveal className="relative mx-auto w-full max-w-[22rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-[30%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_16%,transparent),transparent)]"
      />
      <div className="relative -rotate-2 rounded-md border border-hairline bg-card p-6 shadow-[0_24px_50px_-28px_rgb(42_37_34/0.45)] md:p-8">
        <p className="font-display text-h3">{title}</p>
        <span aria-hidden="true" className="mt-3 block h-px bg-hairline" />
        <ul className="mt-4 flex flex-col">
          {factors.map((f, i) => (
            <li key={f} className="flex items-center gap-3 border-b border-dashed border-hairline py-3 last:border-b-0">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-6 shrink-0 text-accent"
                style={{ '--i': i } as CSSProperties}
              >
                <circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.12" />
                <path
                  className="plan-check"
                  d="M7 12.5l3.2 3.2L17 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                />
              </svg>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

// Моят подход: първо ежедневната връзка във Viber с телефона, после нагласеният план с листа.
export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="overflow-x-clip bg-surface">
      <div className="gutter mx-auto flex max-w-6xl flex-col pt-16 pb-16 md:pt-24 md:pb-24">
        <h2 id="approach-title" className="text-center text-h1 font-semibold">
          {approach.title}
        </h2>

        {/* Телефонът се реже от тънката линия под него. */}
        <div className="mt-12 grid items-center gap-12 overflow-hidden border-b border-hairline md:mt-16 md:grid-cols-12">
          <div className="flex flex-col gap-8 md:col-span-6 md:pb-16">
            <h3 className={blockTitle}>{approach.viber.title}</h3>
            {/* Ползите: календар за ежедневните стъпки, човек за подкрепата. */}
            <ul className="flex flex-col gap-6">
              {approach.viber.benefits.map((b, i) => (
                <li key={b.title} className="flex gap-4">
                  <span aria-hidden="true" className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-hairline bg-card text-link">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {benefitIcons[i]}
                    </svg>
                  </span>
                  <div className="flex flex-col gap-1">
                    <p className="font-semibold">{b.title}</p>
                    <p className="max-w-[30em] text-muted">{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="-mb-[28%] md:col-span-6 md:mb-[-6rem]">
            <Phone />
          </div>
        </div>

        <div className="mt-16 grid items-center gap-12 md:mt-24 md:grid-cols-12">
          <div className="flex flex-col items-start gap-4 md:order-2 md:col-span-6">
            <div>
              <h3 className={blockTitle}>{approach.plan.title}</h3>
              <p className="mt-1 font-display text-[1.25rem] leading-snug text-muted">{approach.plan.subtitle}</p>
            </div>
            <p className="max-w-[32em]">{approach.plan.text}</p>
            <BookButton placement="approach" className="mt-6 max-md:w-full">
              {bookingLabel}
            </BookButton>
          </div>
          <div className="md:order-1 md:col-span-6">
            <PlanSheet />
          </div>
        </div>
      </div>
    </section>
  )
}
