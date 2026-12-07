import { useEffect, useState } from 'react'
import { Link, useLocation, useMatch } from 'react-router'
import { getService, navLinks, site } from '../content/site'
import { BookButton } from './Cta'

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const service = getService(useMatch('/uslugi/:slug')?.params.slug)
  const hasBar = service !== undefined

  useEffect(() => setOpen(false), [location])

  // На телефон бутонът в хедъра и този в началото на страницата стоят почти един над друг.
  // Затова хедърът крие своя, докато бутонът в началото се вижда, и го показва, щом той излезе от екрана.
  const [heroCtaVisible, setHeroCtaVisible] = useState(false)
  useEffect(() => {
    const heroCta = document.querySelector('[data-hero-cta]')
    if (!heroCta) {
      setHeroCtaVisible(false)
      return
    }
    const headerH = document.querySelector('header')?.getBoundingClientRect().height ?? 0
    const observer = new IntersectionObserver(([entry]) => setHeroCtaVisible(entry.isIntersecting), {
      rootMargin: `-${Math.round(headerH)}px 0px 0px 0px`,
    })
    observer.observe(heroCta)
    return () => observer.disconnect()
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-40 border-b border-hairline bg-bg/95 backdrop-blur-sm">
      <div className="gutter mx-auto flex h-(--header-h) max-w-6xl items-center justify-between gap-3">
        <Link
          to="/"
          aria-label={`${site.brandName} — начало`}
          className="inline-flex min-h-11 shrink-0 items-center no-underline"
        >
          <img src="/brand/logo-circle.svg" alt="" width={892} height={892} className="size-14 md:size-24" />
        </Link>

        <nav aria-label="Основно меню" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="inline-flex min-h-11 items-center text-small font-medium text-ink no-underline hover:text-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <BookButton placement="header" size="sm" service={service?.slug} className={hasBar || heroCtaVisible ? 'max-md:hidden' : ''} />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Затвори менюто' : 'Отвори менюто'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              {open ? (
                <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M3 8h16M3 14h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Основно меню"
          className="absolute inset-x-0 top-full border-y border-hairline bg-bg shadow-[0_12px_24px_-16px_rgb(0_0_0/0.25)] transition-[opacity,translate] duration-200 ease-(--ease-out) starting:-translate-y-2 starting:opacity-0 motion-reduce:starting:translate-y-0 md:hidden"
        >
          <ul className="gutter mx-auto flex max-w-6xl flex-col py-2">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-hairline last:border-b-0">
                <Link
                  to={link.href}
                  className="block py-4 font-display text-[1.25rem] text-ink no-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
