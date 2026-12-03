import { Link } from 'react-router'
import { site } from '../content/site'
import { ExampleTag } from './ExampleTag'

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="gutter mx-auto grid max-w-6xl gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr] md:py-16">
        <div className="flex max-w-sm flex-col gap-4">
          <picture>
            <source srcSet="/brand/logo-full-dark.svg" media="(prefers-color-scheme: dark)" />
            <img src="/brand/logo-full.svg" alt={site.brandName} width={1160} height={1060} loading="lazy" className="h-auto w-44 md:w-52" />
          </picture>
          <p className="text-small text-muted">
            Информация и подкрепа за съня на децата. Тази услуга не замества педиатъра и не е медицински съвет.
          </p>
        </div>

        <nav aria-label="Правна информация" className="flex flex-col items-start gap-1">
          <p className="mb-2 text-small font-semibold text-ink">Правна информация</p>
          <Link to="/poveritelnost" className="inline-flex min-h-11 items-center text-small text-ink">
            Политика за поверителност
          </Link>
          <Link to="/otkaz-ot-otgovornost" className="inline-flex min-h-11 items-center text-small text-ink">
            Медицински отказ от отговорност
          </Link>
        </nav>

        <div className="flex flex-col items-start gap-1">
          <p className="mb-2 text-small font-semibold text-ink">Контакт</p>
          <p className="py-3 text-small text-ink select-all">{site.email}</p>
          <a
            href={site.instagramUrl}
            className="-ml-2.5 inline-grid size-11 place-items-center text-ink hover:text-link"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram (отваря се в нов раздел)"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <ExampleTag>Примерни данни за контакт</ExampleTag>
        </div>
      </div>
      <div className="gutter mx-auto max-w-6xl border-t border-hairline py-6 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))]">
        <p className="text-[0.8125rem] text-muted">
          © {new Date().getFullYear()} {site.brandName}
        </p>
      </div>
    </footer>
  )
}
