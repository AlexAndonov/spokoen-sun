import type { ReactNode } from 'react'

/** Simple page shell for routes whose content is not built yet. */
export function PlaceholderPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="gutter mx-auto flex max-w-3xl flex-col items-start gap-6 py-16 md:py-24">
      <h1 className="text-h2">{title}</h1>
      {children}
    </section>
  )
}
