import { workProcess } from '../../content/site'

export function HowIWork() {
  return (
    <section id="kak-rabotya" aria-labelledby="how-title" className="bg-bg">
      <div className="gutter mx-auto flex max-w-6xl flex-col gap-10 py-16 md:gap-12 md:py-24">
        <h2 id="how-title" className="text-h2">
          {workProcess.title}
        </h2>

        <ol className="grid border-b border-hairline sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-8">
          {workProcess.steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-2.5 border-t border-hairline py-6 lg:pb-8">
              <h3 className="text-[1.25rem] leading-snug font-bold">
                <span className="mr-2 font-normal text-rose tabular-nums">{i + 1}.</span>
                {step.title}
              </h3>
              <p className="max-w-[30em] text-muted">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <p className="max-w-[40em] text-muted">{workProcess.note}</p>
      </div>
    </section>
  )
}
