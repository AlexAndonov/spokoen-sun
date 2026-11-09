import { exampleTestimonials, features } from '../../content/site'
import { ExampleTag } from '../../components/ExampleTag'

/** Turned off entirely with `features.testimonials` when the client has no real ones. */
export function Testimonials() {
  if (!features.testimonials) return null

  return (
    <section aria-labelledby="testimonials-title">
      <div className="gutter mx-auto flex max-w-6xl flex-col gap-12 py-16 md:py-24">
        <div className="flex flex-col items-start gap-4">
          <h2 id="testimonials-title" className="text-h2">
            Какво казват семействата
          </h2>
          <ExampleTag>Примерни отзиви</ExampleTag>
        </div>

        <ul className="grid gap-10 md:grid-cols-3 md:gap-12">
          {exampleTestimonials.map((t) => (
            <li key={t.quote}>
              <figure className="flex h-full flex-col gap-4 border-t border-hairline pt-5">
                <blockquote className="font-display text-[1.25rem] leading-snug text-ink soft-italic">„{t.quote}“</blockquote>
                <figcaption className="mt-auto text-small text-muted">{t.attribution}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
