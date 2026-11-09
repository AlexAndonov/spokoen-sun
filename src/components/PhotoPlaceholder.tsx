type PhotoPlaceholderProps = {
  /** Describes the photo that will replace this block. */
  alt: string
  /** Short note on what the real photo should show. */
  caption: string
  /** Aspect ratio classes, e.g. "aspect-[4/5]". */
  className?: string
}

export function PhotoPlaceholder({ alt, caption, className = 'aspect-[4/5]' }: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Място за примерна снимка: ${alt}`}
      className={`grain relative flex w-full max-w-full items-end overflow-hidden rounded-md border border-dashed border-placeholder-edge bg-placeholder ${className}`}
    >
      <svg
        className="absolute top-1/2 left-1/2 size-12 -translate-x-1/2 -translate-y-1/2 text-placeholder-edge"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <rect x="5" y="9" width="38" height="30" rx="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17" cy="19" r="3.5" stroke="currentColor" strokeWidth="2" />
        <path d="M7 35l11-11 8 8 5-5 10 10" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <span className="relative m-3 rounded-sm bg-bg px-2.5 py-1.5 text-[0.8125rem] leading-snug text-muted">
        <strong className="block text-[0.75rem] font-semibold tracking-[0.06em] text-ink uppercase">
          Примерна снимка
        </strong>
        {caption}
      </span>
    </div>
  )
}
