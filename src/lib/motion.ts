const MAX_DELAY = 0.4

function reveal(targets: Element[], stagger: number, variant?: string) {
  if (!targets.length) return () => {}

  targets.forEach((el) => el.classList.add('reveal', ...(variant ? [variant] : [])))

  const observer = new IntersectionObserver(
    (entries) => {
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
      el.classList.remove('reveal', 'reveal-in', ...(variant ? [variant] : []))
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
  const steps: Element[] = []

  Array.from(main.querySelectorAll(':scope > section'))
    .slice(1)
    .forEach((section) => {
      const container = section.firstElementChild
      if (!container) return
      Array.from(container.children).forEach((child) => {
        if (holdsBooking(child)) return
        // Блок с data-reveal-steps (примерният чат) се появява на части: всеки [data-reveal-step] поотделно.
        if (child.matches('[data-reveal-steps]')) steps.push(...Array.from(child.querySelectorAll('[data-reveal-step]')))
        else if (child.matches('ul, ol')) items.push(...Array.from(child.children))
        else blocks.push(child)
      })
    })

  const cleanups = [reveal(blocks, 0.08), reveal(items, 0.1), reveal(steps, 0.15, 'reveal-bubble')]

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
