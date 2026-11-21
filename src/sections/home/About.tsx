import { about } from '../../content/site'
import { ExampleTag } from '../../components/ExampleTag'
import { Photo } from '../../components/Photo'

export function About() {
  return (
    <section id="za-men" aria-labelledby="about-title" className="bg-surface">
      <div className="gutter mx-auto flex max-w-6xl flex-col gap-12 py-16 md:gap-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-12">
          <div className="md:col-span-5">
            <Photo
              src={about.photo}
              alt={about.photoAlt}
              caption={about.photoCaption}
              className="aspect-[4/5]"
              position="56% 50%"
            />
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
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-hairline pt-8">
          <h3 className="text-h3">{about.certificatesTitle}</h3>
          <ul className="grid gap-6 sm:grid-cols-2 md:max-w-4xl md:gap-8">
            {about.certificates.map((c) => (
              <li key={c.src}>
                <a href={c.src} target="_blank" rel="noreferrer" className="block no-underline">
                  <Photo src={c.src} alt={c.alt} caption="Сертификат" className="aspect-[1358/960] transition-opacity hover:opacity-90" />
                  <span className="sr-only"> (отваря се в нов прозорец)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
