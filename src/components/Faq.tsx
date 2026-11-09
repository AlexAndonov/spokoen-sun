import type { FaqItem } from '../content/site'

/** Native <details> accordion: works without JavaScript and with the keyboard. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-hairline">
      {items.map((item) => (
        <details key={item.question} className="faq group border-b border-hairline">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-[1.25rem] leading-snug text-ink [font-variation-settings:'SOFT'_60] [&::-webkit-details-marker]:hidden">
            {item.question}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className="faq-icon mt-1 shrink-0 text-link group-open:rotate-45"
            >
              <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="max-w-[36em] pb-6">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}
