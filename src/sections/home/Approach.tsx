import { approach, bookingLabel } from '../../content/site'
import { BookButton } from '../../components/Cta'
import { ExampleTag } from '../../components/ExampleTag'
import { Swoosh } from '../../components/Swoosh'

type Message = (typeof approach.chat.messages)[number]

function Bubble({ message, first }: { message: Message; first: boolean }) {
  return (
    <li data-reveal-step className="flex items-end gap-3">
      {/* Аватарът стои само до първото съобщение, както в чат. */}
      {first ? (
        <img src="/brand/logo-circle.svg" alt="" width={892} height={892} className="size-11 shrink-0 rounded-full border border-hairline bg-card" />
      ) : (
        <span aria-hidden="true" className="size-11 shrink-0" />
      )}
      <div className="max-w-[22rem] rounded-[1.25rem] rounded-bl-md border border-hairline bg-card px-4 pt-3 pb-2.5 text-[1.0625rem] leading-snug">
        {first && <p className="mb-1 text-small font-semibold text-rose">{approach.chat.name}</p>}
        <p>{message.text}</p>
        {message.steps.length > 0 && (
          <ul className="mt-2 flex flex-col gap-1.5">
            {message.steps.map((step) => (
              <li key={step} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-sun" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-1.5 text-right text-label text-muted tabular-nums">
          <span className="sr-only">Изпратено в </span>
          {message.time}
        </p>
      </div>
    </li>
  )
}

export function Approach() {
  const [plan, support] = approach.points
  return (
    <section aria-labelledby="approach-title" className="bg-surface">
      <div className="gutter mx-auto grid max-w-6xl gap-12 py-16 md:grid-cols-12 md:items-center md:gap-12 md:py-24">
        <div className="flex flex-col items-start md:col-span-6">
          <h2 id="approach-title" className="text-h2">
            {approach.title}
          </h2>

          <div className="mt-8 flex flex-col gap-3">
            <h3 className="text-h3 font-bold">{plan.title}</h3>
            <p className="max-w-[32em]">{plan.text}</p>
          </div>

          <Swoosh className="my-8 w-28" />

          <div className="flex flex-col gap-3">
            <h3 className="text-h3 font-bold">{support.title}</h3>
            <p className="max-w-[32em]">{support.text}</p>
          </div>

          <BookButton placement="approach" className="mt-10 max-md:hidden">
            {bookingLabel}
          </BookButton>
        </div>

        {/* Съобщенията се появяват едно по едно (вж. lib/motion.ts), а не като един блок. */}
        <figure data-reveal-steps className="flex flex-col gap-4 md:col-span-6 md:pl-6 lg:pl-12">
          <ol aria-label="Примерен разговор във Viber" className="flex flex-col gap-2">
            {approach.chat.messages.map((m, i) => (
              <Bubble key={m.time} message={m} first={i === 0} />
            ))}
          </ol>
          <figcaption data-reveal-step className="pl-14">
            <ExampleTag />
          </figcaption>
        </figure>

        <BookButton placement="approach" className="w-full md:hidden">
          {bookingLabel}
        </BookButton>
      </div>
    </section>
  )
}
