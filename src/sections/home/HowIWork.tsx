import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { workProcess, type WorkStepKind } from '../../content/site'

// „Как протича работата“: всяка стъпка е голяма карта с текст вляво и малка илюстрация вдясно, която показва стъпката.
// При скролване картите залепват една върху друга (стиловете са в index.css, .how-card), и на телефон, и на широк екран.

function Icon({ kind, className = '' }: { kind: WorkStepKind | 'play' | 'check'; className?: string }) {
  const paths: Record<WorkStepKind | 'play' | 'check', ReactNode> = {
    call: <path d="M6.5 3.5h2.6l1.4 3.8-1.9 1.3a10.5 10.5 0 0 0 4.8 4.8l1.3-1.9 3.8 1.4v2.6a2 2 0 0 1-2.2 2A14.6 14.6 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />,
    log: (
      <>
        <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
        <path d="M3.5 9.5h17M3.5 14.5h17M9 9.5v10" />
      </>
    ),
    meet: (
      <>
        <rect x="3" y="6.5" width="12" height="11" rx="2" />
        <path d="m15 10.5 5.5-3v9l-5.5-3" />
      </>
    ),
    viber: <path d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H10l-4 3.5V16h0.5a2 2 0 0 1-2-2Z" />,
    play: <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />,
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[kind]}
    </svg>
  )
}

// Прозорче с горна лента: икона и име.
function Window({ kind, label, children }: { kind: WorkStepKind; label: string; children: ReactNode }) {
  return (
    <figure className="w-full max-w-md min-w-0 overflow-hidden rounded-md border border-hairline bg-card">
      <figcaption className="flex items-center gap-2.5 border-b border-hairline px-4 py-3 text-small text-muted">
        <Icon kind={kind} className="size-4.5 shrink-0" />
        <span>{label}</span>
      </figcaption>
      <div className="p-4 sm:p-5">{children}</div>
    </figure>
  )
}

const { visuals } = workProcess

function CallVisual() {
  const v = visuals.call
  return (
    <Window kind="call" label={v.label}>
      <p className="text-small text-muted">{v.topicsTitle}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {v.topics.map((t) => (
          <li key={t} className="rounded-full border border-hairline px-3 py-1 text-small">
            {t}
          </li>
        ))}
      </ul>
    </Window>
  )
}

function LogVisual() {
  const v = visuals.log
  return (
    <Window kind="log" label={v.label}>
      <table className="w-full text-small">
        <thead>
          <tr className="text-left text-muted">
            <th scope="col" className="w-20 pb-2 font-normal">
              {v.columns[0]}
            </th>
            <th scope="col" className="pb-2 font-normal">
              {v.columns[1]}
            </th>
          </tr>
        </thead>
        {/* Редове като на истински шаблон, който попълвате: примерни часове, „Какво се случи“ е празно. */}
        <tbody aria-hidden="true">
          {v.times.map((time) => (
            <tr key={time} className="h-10 border-t border-hairline">
              <td className="border-r border-dashed border-hairline text-muted tabular-nums">{time}</td>
              <td />
            </tr>
          ))}
        </tbody>
      </table>
    </Window>
  )
}

function MeetVisual() {
  const v = visuals.meet
  return (
    <Window kind="meet" label={v.label}>
      <ul className="flex flex-col gap-3">
        {v.items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm bg-accent-soft text-accent">
              <Icon kind="check" className="size-3.5" />
            </span>
            <span className="text-small">{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center gap-3 rounded-md bg-surface px-3 py-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
          <Icon kind="play" className="size-3.5 translate-x-px" />
        </span>
        <span className="text-small">{v.recording}</span>
        {/* Вълната на записа: само рисунка. */}
        <span aria-hidden="true" className="ml-auto flex h-5 items-center gap-[3px]">
          {[40, 75, 55, 95, 60, 35, 80, 50, 70, 30, 55, 45].map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-muted/50" style={{ height: `${h}%` }} />
          ))}
        </span>
      </div>
    </Window>
  )
}

function ViberVisual() {
  const v = visuals.viber
  return (
    <Window kind="viber" label={v.label}>
      <ul className="flex flex-col">
        {v.days.map((d, i) => (
          <li key={d.day} className={`flex items-center gap-3 py-2.5 ${i > 0 ? 'border-t border-hairline' : ''}`}>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-card text-link">
              <Icon kind="viber" className="size-4.5" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-small font-semibold">{d.day}</span>
              <span className="text-small text-muted">{d.text}</span>
            </span>
            <span className="ml-auto self-start pt-0.5 text-label text-muted tabular-nums">{d.time}</span>
          </li>
        ))}
      </ul>
    </Window>
  )
}

const visualFor: Record<WorkStepKind, () => ReactNode> = {
  call: CallVisual,
  log: LogVisual,
  meet: MeetVisual,
  viber: ViberVisual,
}

// Записва височината на всяка карта в --card-h, за да знае CSS-ът кога висока карта е прочетена докрай и може да залепне.
function useCardHeights() {
  const ref = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const cards = Array.from(ref.current?.children ?? []) as HTMLElement[]
    const observer = new ResizeObserver((entries) => {
      entries.forEach((e) => {
        const el = e.target as HTMLElement
        el.style.setProperty('--card-h', `${el.offsetHeight}px`)
      })
    })
    cards.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return ref
}

export function HowIWork() {
  const listRef = useCardHeights()
  return (
    <section id="kak-rabotya" aria-labelledby="how-title" className="bg-bg">
      <div className="gutter mx-auto flex max-w-6xl flex-col py-12 md:py-24">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2 id="how-title" className="text-center text-h1 font-semibold">
            {workProcess.title}
          </h2>
        </div>

        {/* Голямото разстояние между картите държи залепената карта изцяло видима известно време,
            преди следващата да я покрие, за да не трябва да се скролва прецизно. */}
        <ol ref={listRef} className="mt-8 flex flex-col gap-[12vh] md:mt-16 lg:gap-[18vh]">
          {workProcess.steps.map((step, i) => {
            const Visual = visualFor[step.kind]
            return (
              <li
                key={step.kind}
                style={{ '--stack': i } as CSSProperties}
                className="how-card grid grid-cols-1 overflow-hidden rounded-[1.25rem] border border-hairline bg-card shadow-[0_-10px_30px_-24px_rgb(42_37_34/0.35)] lg:min-h-[30rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
              >
                <div className="flex flex-col p-5 sm:p-8 lg:p-12">
                  <span aria-hidden="true" className="font-display text-[2.25rem] leading-none text-muted/70 tabular-nums sm:text-[2.75rem] lg:text-[3.5rem]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-h3 sm:mt-4">
                    <span className="sr-only">{i + 1}. </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[30em] text-pretty sm:mt-3">{step.text}</p>

                  <div className="mt-6 border-t border-hairline pt-4 sm:mt-8 sm:pt-5 lg:mt-auto">
                    <p className="text-small text-muted">{workProcess.getsLabel}</p>
                    <p className="mt-1 max-w-[28em] font-semibold text-pretty">{step.gets}</p>
                  </div>
                </div>

                <div className="flex items-center justify-center bg-surface p-3 sm:p-8 lg:p-10">
                  <Visual />
                </div>
              </li>
            )
          })}
        </ol>

        <p className="mx-auto mt-10 max-w-[36em] text-center text-small text-pretty text-muted">{workProcess.note}</p>
      </div>
    </section>
  )
}
