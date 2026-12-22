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

const blockTitle = 'font-display text-[clamp(1.375rem,1.1rem+1.2vw,2.125rem)] leading-[1.15] text-heading'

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
    <Reveal className="relative mx-auto w-[min(15rem,64vw)] md:w-[19rem]">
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
              {/* Истинското лого на Viber (от simple-icons), бяло върху лилавото на Viber. */}
              <span aria-hidden="true" className="grid size-5 place-items-center rounded-[0.35rem] bg-[#7360F2]">
                <svg viewBox="0 0 24 24" className="size-3.5 text-white" fill="currentColor">
                  <path d="M11.4 0C9.473.028 5.333.344 3.02 2.467 1.302 4.187.696 6.7.633 9.817.57 12.933.488 18.776 6.12 20.36h.003l-.004 2.416s-.037.977.61 1.177c.777.242 1.234-.5 1.98-1.302.407-.44.972-1.084 1.397-1.58 3.85.326 6.812-.416 7.15-.525.776-.252 5.176-.816 5.892-6.657.74-6.02-.36-9.83-2.34-11.546-.596-.55-3.006-2.3-8.375-2.323 0 0-.395-.025-1.037-.017zm.058 1.693c.545-.004.88.017.88.017 4.542.02 6.717 1.388 7.222 1.846 1.675 1.435 2.53 4.868 1.906 9.897v.002c-.604 4.878-4.174 5.184-4.832 5.395-.28.09-2.882.737-6.153.524 0 0-2.436 2.94-3.197 3.704-.12.12-.26.167-.352.144-.13-.033-.166-.188-.165-.414l.02-4.018c-4.762-1.32-4.485-6.292-4.43-8.895.054-2.604.543-4.738 1.996-6.173 1.96-1.773 5.474-2.018 7.11-2.03zm.38 2.602c-.167 0-.303.135-.304.302 0 .167.133.303.3.305 1.624.01 2.946.537 4.028 1.592 1.073 1.046 1.62 2.468 1.633 4.334.002.167.14.3.307.3.166-.002.3-.138.3-.304-.014-1.984-.618-3.596-1.816-4.764-1.19-1.16-2.692-1.753-4.447-1.765zm-3.96.695c-.19-.032-.4.005-.616.117l-.01.002c-.43.247-.816.562-1.146.932-.002.004-.006.004-.008.008-.267.323-.42.638-.46.948-.008.046-.01.093-.007.14 0 .136.022.27.065.4l.013.01c.135.48.473 1.276 1.205 2.604.42.768.903 1.5 1.446 2.186.27.344.56.673.87.984l.132.132c.31.308.64.6.984.87.686.543 1.418 1.027 2.186 1.447 1.328.733 2.126 1.07 2.604 1.206l.01.014c.13.042.265.064.402.063.046.002.092 0 .138-.008.31-.036.627-.19.948-.46.004 0 .003-.002.008-.005.37-.33.683-.72.93-1.148l.003-.01c.225-.432.15-.842-.18-1.12-.004 0-.698-.58-1.037-.83-.36-.255-.73-.492-1.113-.71-.51-.285-1.032-.106-1.248.174l-.447.564c-.23.283-.657.246-.657.246-3.12-.796-3.955-3.955-3.955-3.955s-.037-.426.248-.656l.563-.448c.277-.215.456-.737.17-1.248-.217-.383-.454-.756-.71-1.115-.25-.34-.826-1.033-.83-1.035-.137-.165-.31-.265-.502-.297zm4.49.88c-.158.002-.29.124-.3.282-.01.167.115.312.282.324 1.16.085 2.017.466 2.645 1.15.63.688.93 1.524.906 2.57-.002.168.13.306.3.31.166.003.305-.13.31-.297.025-1.175-.334-2.193-1.067-2.994-.74-.81-1.777-1.253-3.05-1.346h-.024zm.463 1.63c-.16.002-.29.127-.3.287-.008.167.12.31.288.32.523.028.875.175 1.113.422.24.245.388.62.416 1.164.01.167.15.295.318.287.167-.008.295-.15.287-.317-.03-.644-.215-1.178-.58-1.557-.367-.378-.893-.574-1.52-.607h-.018z" />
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

// Лист „Планът се прави по:“: нещата, от които се прави планът, се отмятат едно по едно.
function PlanSheet() {
  const { title, factors } = approach.plan.sheet
  return (
    <Reveal className="relative mx-auto w-full max-w-[22rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-[30%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_16%,transparent),transparent)]"
      />
      <div className="relative -rotate-2 rounded-md border border-hairline bg-card p-5 shadow-[0_24px_50px_-28px_rgb(42_37_34/0.45)] md:p-8">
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
    <section aria-labelledby="approach-title" className="overflow-x-clip bg-bg">
      <div className="gutter mx-auto flex max-w-6xl flex-col pt-12 pb-12 md:pt-24 md:pb-24">
        <h2 id="approach-title" className="text-center text-h1 font-semibold">
          {approach.title}
        </h2>

        {/* Телефонът се реже от тънката линия под него. */}
        <div className="mt-8 grid items-center gap-8 overflow-hidden md:gap-12 border-b border-hairline md:mt-16 md:grid-cols-12">
          <div className="flex flex-col gap-6 md:col-span-6 md:gap-8 md:pb-16">
            <h3 className={blockTitle}>{approach.viber.title}</h3>
            {/* Ползите: календар за ежедневните стъпки, човек за подкрепата. */}
            <ul className="flex flex-col gap-5 md:gap-6">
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

        <div className="mt-12 grid items-center gap-8 md:mt-24 md:gap-12 md:grid-cols-12">
          <div className="flex flex-col items-start gap-4 md:order-2 md:col-span-6">
            <h3 className={blockTitle}>{approach.plan.title}</h3>
            <p className="max-w-[32em]">{approach.plan.text}</p>
            {/* На компютър бутонът е под текста; на телефон е най-долу, под листа с плана. */}
            <BookButton placement="approach" className="mt-6 max-md:hidden">
              {bookingLabel}
            </BookButton>
          </div>
          <div className="md:order-1 md:col-span-6">
            <PlanSheet />
          </div>
          <BookButton placement="approach" className="mt-4 w-full md:hidden">
            {bookingLabel}
          </BookButton>
        </div>
      </div>
    </section>
  )
}
