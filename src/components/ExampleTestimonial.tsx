import { exampleTestimonial, features } from '../content/site'
import { ExampleTag } from './ExampleTag'

/** Marked placeholder for a real quote. Hidden when `features.testimonials` is off. */
export function ExampleTestimonial({ className = '' }: { className?: string }) {
  if (!features.testimonials) return null
  return (
    <figure className={`flex flex-col items-start gap-3 border-t border-hairline pt-5 ${className}`}>
      <ExampleTag>Примерен отзив</ExampleTag>
      <blockquote className="font-display text-[1.1875rem] leading-snug text-ink soft-italic">
        „{exampleTestimonial.quote}“
      </blockquote>
      <figcaption className="text-small text-muted">{exampleTestimonial.attribution}</figcaption>
    </figure>
  )
}
