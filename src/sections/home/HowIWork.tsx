import { howIWork } from '../../content/site'

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const drawings = [
  <g key="lamp" {...line}>
    <path d="M62 22h36l18 40H44Z" fill="#F2CF94" />
    <path d="M80 62v42M60 106h40M34 106h92" />
    <path d="M30 72l-10 5M130 72l10 5M34 46l-12-3M126 46l12-3" />
  </g>,
  <g key="clock" {...line}>
    <circle cx="80" cy="62" r="42" fill="#DCE6DE" />
    <path d="M80 62V36M80 62l18 12M80 26v3M80 95v3M44 62h3M113 62h3M54 98l-8 12M106 98l8 12" />
  </g>,
  <g key="moon" {...line}>
    <path d="M100 98A44 44 0 1 1 92 18 36 36 0 0 0 100 98Z" fill="#F2CF94" />
    <path d="M118 34v12M112 40h12M130 70v8M126 74h8" />
  </g>,
  <g key="child" {...line}>
    <path d="M14 104h132M24 104V84q0-10 12-10h28" />
    <circle cx="58" cy="62" r="22" fill="#F3D9C2" />
    <path d="M46 64q4 4 8 0M62 64q4 4 8 0M54 73q4 3 8 0M56 40q3-7 9-4" />
    <path d="M42 104q-2-24 22-22 18-14 48-6 26 6 26 28Z" fill="#DCE6DE" />
    <path d="M102 30h12l-12 14h12M126 14h9l-9 10h9" />
  </g>,
]

export function HowIWork() {
  return (
    <section id="kak-rabotya" aria-labelledby="how-title" className="bg-bg">
      <div className="gutter mx-auto flex max-w-6xl flex-col gap-12 py-16 md:py-24">
        <h2 id="how-title" className="text-h2">
          {howIWork.title}
        </h2>
        <div>
          <ul className="book grid sm:grid-cols-2 lg:grid-cols-4">
            {howIWork.steps.map((s, i) => (
              <li key={s.title} className="book-page flex flex-col items-center gap-8 px-6 py-10 text-center">
                <svg viewBox="0 0 160 120" className="w-44 max-w-full shrink-0" aria-hidden="true">
                  {drawings[i]}
                </svg>
                <p className="text-[1.125rem] leading-snug">
                  <strong className="block font-display text-h3 font-semibold">{s.title}</strong>
                  {s.text && <span className="mt-1.5 block">{s.text}</span>}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
