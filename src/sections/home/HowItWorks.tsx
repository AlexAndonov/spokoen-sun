import { howItWorks } from '../../content/site'
import { BookButton } from '../../components/Cta'

export function HowItWorks() {
  return (
    <section id="kak-raboti" aria-labelledby="how-it-works-title">
      <div className="gutter mx-auto flex max-w-6xl flex-col gap-12 py-16 md:py-24">
        <h2 id="how-it-works-title" className="text-h2">
          {howItWorks.title}
        </h2>

        <ol className="grid gap-10 md:grid-cols-3 md:gap-12">
          {howItWorks.steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3 border-t border-hairline pt-6">
              <span aria-hidden="true" className="font-display text-[2.5rem] leading-none text-link">
                {i + 1}
              </span>
              <h3 className="text-h3">{step.title}</h3>
              <p className="max-w-[30em] text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col items-start gap-3">
          <BookButton placement="how-it-works" />
          <p className="text-small text-muted">Без ангажимент.</p>
        </div>
      </div>
    </section>
  )
}
