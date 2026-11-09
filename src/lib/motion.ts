/*
  Light motion for tired parents, with no animation library (it would add ~46 kB of gzipped JavaScript
  for an effect the browser does natively). The rules:
  - Content is visible by default; the hidden start state is added before the first paint and only for
    sections below the first screen, so nothing waits to appear.
  - The first section of every page is never animated, and neither is anything that holds a booking link,
    so "Book a free call" is usable from the first frame.
  - One quiet move, once: a short fade and a small rise. Opacity only (never visibility), so keyboard
    focus and screen readers reach everything even before it has been revealed.
  - Nothing runs for prefers-reduced-motion. The styles are in src/index.css (.reveal, .reveal-in).
*/

const MAX_DELAY = 0.4

/** Hides the targets, then reveals each one the first time it scrolls into view. Returns a cleanup. */
function reveal(targets: Element[], stagger: number) {
  if (!targets.length) return () => {}

  targets.forEach((el) => el.classList.add('reveal'))

  const observer = new IntersectionObserver(
    (entries) => {
      // Elements that arrive together are staggered from top to bottom, then left to right.
      const entering = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      entering.forEach((entry, i) => {
        const el = entry.target as HTMLElement
        el.style.setProperty('--reveal-delay', `${Math.min(i * stagger, MAX_DELAY)}s`)
        el.classList.add('reveal-in')
        observer.unobserve(el)
      })
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  targets.forEach((el) => observer.observe(el))

  return () => {
    observer.disconnect()
    targets.forEach((el) => {
      el.classList.remove('reveal', 'reveal-in')
      ;(el as HTMLElement).style.removeProperty('--reveal-delay')
    })
  }
}

const holdsBooking = (el: Element) => el.matches('a[href*="#razgovor"]') || el.querySelector('a[href*="#razgovor"]') !== null

export function initMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const main = document.querySelector('main')
  if (!main) return

  const blocks: Element[] = []
  const items: Element[] = []
  const logRows: Element[] = []

  // Skip the first section: it is the opening screen of the page.
  Array.from(main.querySelectorAll(':scope > section'))
    .slice(1)
    .forEach((section) => {
      if (section.id === 'razgovor') return
      const container = section.firstElementChild
      if (!container) return
      Array.from(container.children).forEach((child) => {
        if (holdsBooking(child)) return
        if (child.querySelector('[data-log]')) {
          // The sleep log: its lines arrive one after another, like entries being written.
          logRows.push(...Array.from(child.querySelectorAll('[data-log] > li')))
          return
        }
        if (child.matches('ul, ol')) items.push(...Array.from(child.children))
        else blocks.push(child)
      })
    })

  const cleanups = [reveal(blocks, 0.08), reveal(items, 0.1), reveal(logRows, 0.14)]

  // Keyboard focus never waits: tabbing into a block that has not appeared yet shows it at once.
  const onFocusIn = (event: FocusEvent) => {
    const el = (event.target as Element).closest<HTMLElement>('.reveal:not(.reveal-in)')
    if (!el) return
    el.style.setProperty('--reveal-delay', '0s')
    el.classList.add('reveal-in')
  }
  main.addEventListener('focusin', onFocusIn)

  return () => {
    main.removeEventListener('focusin', onFocusIn)
    cleanups.forEach((fn) => fn())
  }
}
