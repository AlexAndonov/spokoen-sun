import { useEffect, useState, type ReactNode, type RefObject } from 'react'

export function useStickyBar(heroCta: RefObject<HTMLElement | null>, finalCta: RefObject<HTMLElement | null>) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const hero = heroCta.current?.getBoundingClientRect()
      const final = finalCta.current?.getBoundingClientRect()
      if (!hero || !final) return
      const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
      setShow(hero.bottom < headerBottom && final.top > window.innerHeight)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [heroCta, finalCta])

  return show
}

export function StickyBar({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <div
      hidden={!show}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-bg/95 backdrop-blur-sm md:hidden"
    >
      <div className="gutter flex items-center justify-between gap-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))]">
        {children}
      </div>
    </div>
  )
}
