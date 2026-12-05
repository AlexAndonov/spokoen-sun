import { finalCta, hero, site } from '../../content/site'
import { BookButton } from '../../components/Cta'
import { Swoosh } from '../../components/Swoosh'

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="bg-surface">
      <div className="gutter mx-auto grid max-w-5xl items-center gap-10 py-16 md:grid-cols-12 md:gap-14 md:py-24">
        <img
          src="/brand/logo-circle.svg"
          alt=""
          width={892}
          height={892}
          loading="lazy"
          // На телефон футърът веднага под секцията започва със същото лого, затова тук то е само от md нагоре.
          className="hidden md:col-span-5 md:block md:w-full md:max-w-[19rem] md:justify-self-end"
        />

        <div className="flex flex-col items-start md:col-span-7">
          <h2 id="final-cta-title" className="max-w-[16em] text-h2">
            {finalCta.title}
          </h2>
          <p className="mt-4 max-w-[30em] text-body">{finalCta.text}</p>

          <Swoosh className="mt-8 w-32" />
          <p className="soft-italic mt-3 font-display text-h3 text-heading">{site.consultantName}</p>

          <div className="mt-8 flex w-full flex-col items-start gap-3 sm:w-auto">
            <BookButton placement="home-final" className="w-full sm:w-auto">
              {finalCta.cta}
            </BookButton>
            <p className="text-small text-muted">{hero.reassurance}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
