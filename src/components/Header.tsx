import { useEffect, useState } from 'react'
import { Link, useLocation, useMatch } from 'react-router'
import { getService, navLinks, site } from '../content/site'
import { BookButton } from './Cta'

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  // On a service page, the header button preselects that service too.
  const service = getService(useMatch('/uslugi/:slug')?.params.slug)
  // The home page and service pages show a bottom booking bar on phones instead of a header button.
  const isHome = useMatch('/') !== null
  const hasBar = service !== undefined || isHome

  useEffect(() => setOpen(false), [location])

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
          className="inline-flex min-h-11 shrink-0 items-center gap-2.5 no-underline md:gap-3"
        >
          {/* Round mark (drawing only, lines thickened for small sizes) beside the wordmark. Light wordmark on dark screens. */}
          <img src="/brand/logo-mark.svg" alt="" width={732} height={732} className="size-11 md:size-14" />
          <picture>
            <source srcSet="/brand/logo-wordmark-dark.svg" media="(prefers-color-scheme: dark)" />
            <img src="/brand/logo-wordmark.svg" alt="" width={575} height={152} className="h-8 w-auto md:h-10" />
          </picture>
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
          {/* Where a bottom booking bar exists, phones get that instead. */}
          <BookButton placement="header" size="sm" service={service?.slug} className={hasBar ? 'max-md:hidden' : ''} />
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
        // Overlays the page instead of pushing it down, so closing it never shifts an anchor target.
        <nav
          id="mobile-nav"
          aria-label="Основно меню"
          className="absolute inset-x-0 top-full border-y border-hairline bg-bg shadow-[0_12px_24px_-16px_rgb(0_0_0/0.25)] md:hidden"
        >
          <ul className="gutter mx-auto flex max-w-6xl flex-col py-2">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-hairline last:border-b-0">
                <Link
                  to={link.href}
                  className="block py-4 font-display text-[1.25rem] text-ink no-underline [font-variation-settings:'SOFT'_60]"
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
