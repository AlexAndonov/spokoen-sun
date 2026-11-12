import { useEffect, useRef, useState, type RefObject } from 'react'
import { Link } from 'react-router'
import { formatPrice, quizQuestions, recommendService, site, type QuizAnswers } from '../content/site'
import { BookButton } from '../components/Cta'
import { ExampleTag } from '../components/ExampleTag'
import { track } from '../lib/analytics'

/*
  Answers live only in this component's state. They never go into the URL or browser
  storage; only the recommended service travels on, via the booking link.
*/
export function Quiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswers>({})
  const started = useRef(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)

  const total = quizQuestions.length
  const done = step >= total

  // Move focus to the new question or result so screen readers announce it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    headingRef.current?.focus()
  }, [step])

  function choose(optionId: string) {
    const question = quizQuestions[step]
    const next = { ...answers, [question.id]: optionId }
    setAnswers(next)
    if (!started.current) {
      started.current = true
      track('quiz_started')
    }
    if (step + 1 === total) {
      track('quiz_completed', { service: recommendService(next).service.slug })
      // Later: POST `next` to the serverless function that emails the consultant (request body, never the URL).
    }
    setStep(step + 1)
  }

  function restart() {
    setAnswers({})
    setStep(0)
  }

  return (
    <section className="gutter mx-auto flex max-w-2xl flex-col gap-10 pt-10 pb-20 md:pt-16 md:pb-28">
      <title>{`Намерете подходящата подкрепа | ${site.brandName}`}</title>
      <header className="flex flex-col gap-3">
        <h1 className="text-h2">Намерете подкрепата, която пасва на семейството ви</h1>
        {!done && <p className="text-muted">Докоснете отговора, който е най-близо до вас. Без писане, около минута.</p>}
      </header>

      {done ? (
        <Result answers={answers} headingRef={headingRef} onRestart={restart} />
      ) : (
        <div key={step} className="quiz-step flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="text-small text-muted">
              Въпрос {step + 1} от {total}
            </p>
            <div className="flex gap-1.5" aria-hidden="true">
              {quizQuestions.map((q, i) => (
                <span key={q.id} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-link' : 'bg-hairline'}`} />
              ))}
            </div>
          </div>

          <h2 ref={headingRef} tabIndex={-1} className="text-h3 focus:outline-none">
            {quizQuestions[step].question}
          </h2>

          <ul className="flex flex-col gap-3">
            {quizQuestions[step].options.map((option) => {
              const selected = answers[quizQuestions[step].id] === option.id
              return (
                <li key={option.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => choose(option.id)}
                    className={`flex min-h-14 w-full items-center justify-between gap-4 rounded-md border px-5 py-3 text-left text-body text-ink hover:border-link ${
                      selected ? 'border-link bg-accent-soft' : 'border-hairline bg-card'
                    }`}
                  >
                    {option.label}
                    {selected && (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="shrink-0">
                        <path d="M3.5 9.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>

          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="inline-flex min-h-11 items-center self-start text-small font-semibold text-link underline underline-offset-[3px]"
            >
              <span aria-hidden="true">←</span> Назад
            </button>
          )}
        </div>
      )}
    </section>
  )
}

type ResultProps = {
  answers: QuizAnswers
  headingRef: RefObject<HTMLHeadingElement | null>
  onRestart: () => void
}

function Result({ answers, headingRef, onRestart }: ResultProps) {
  const { service, why } = recommendService(answers)

  return (
    <div className="flex flex-col gap-8">
      {/* Only the card animates in; the booking button below is never animated. */}
      <div className="quiz-step flex flex-col gap-4 rounded-md border border-hairline bg-card p-6 md:p-8">
        <h2 ref={headingRef} tabIndex={-1} className="text-h3 focus:outline-none">
          {service.audience}
        </h2>
        <p className="-mt-2 text-small text-muted">Добро място за начало</p>
        <p className="max-w-[34em]">{why}</p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-small text-muted">
          <span>
            От <span className="font-semibold text-ink">{formatPrice(service.priceFrom)}</span> · {service.priceNote}
          </span>
          <ExampleTag>Примерна цена</ExampleTag>
        </p>
      </div>

      <div className="flex flex-col items-start gap-3">
        <p>На безплатния разговор ще поговорим за вашата ситуация и ще проверим дали това е подходящото.</p>
        <BookButton placement="quiz-result" service={service.slug} />
        <p className="text-small text-muted">Без ангажимент.</p>
      </div>

      <div className="flex flex-col items-start gap-3 border-t border-hairline pt-6 text-small">
        <Link to={`/uslugi/${service.slug}`} className="inline-flex min-h-11 items-center font-semibold underline">
          Вижте какво включва пакетът
        </Link>
        <button type="button" onClick={onRestart} className="inline-flex min-h-11 items-center text-muted underline underline-offset-[3px]">
          Започнете отначало
        </button>
        <p className="text-muted">
          Това е предложение, а не медицинска оценка. Ако се притеснявате за здравето на детето, моля, говорете с
          педиатъра си.
        </p>
      </div>
    </div>
  )
}
