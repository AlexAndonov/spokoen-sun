import type { ReactNode } from 'react'

/** Marks placeholder content (prices, reviews, credentials) until real content exists. */
export function ExampleTag({ children = 'Пример' }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-dashed border-muted px-2 py-0.5 text-[0.75rem] font-semibold tracking-[0.06em] whitespace-nowrap text-muted uppercase">
      {children}
    </span>
  )
}
