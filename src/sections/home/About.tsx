import { about } from '../../content/site'
import { ExampleTag } from '../../components/ExampleTag'
import { PhotoPlaceholder } from '../../components/PhotoPlaceholder'

export function About() {
  return (
    <section id="za-men" aria-labelledby="about-title" className="bg-surface">
      <div className="gutter mx-auto grid max-w-6xl gap-10 py-16 md:grid-cols-12 md:items-center md:gap-12 md:py-24">
        <div className="md:col-span-5">
          <PhotoPlaceholder alt={about.photoCaption} caption={about.photoCaption} className="aspect-[4/3] md:aspect-[4/5]" />
        </div>

        <div className="flex min-w-0 flex-col items-start gap-6 md:col-span-7">
          <h2 id="about-title" className="text-h2">
            {about.title}
          </h2>
          <ExampleTag>Примерна биография</ExampleTag>
          {about.paragraphs.map((p) => (
            <p key={p} className="max-w-[34em]">
              {p}
            </p>
          ))}
          <ul className="flex w-full max-w-[34em] flex-col border-t border-hairline">
            {about.credentials.map((c) => (
              <li key={c} className="border-b border-hairline py-3 text-small text-muted">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
