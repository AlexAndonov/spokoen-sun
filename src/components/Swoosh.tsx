// Тънката вълнообразна линия под „Spokoen“ в логото, като изтъняваща се форма.
// Цветът идва от currentColor, по подразбиране малиновото от логото.

export function Swoosh({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 26" fill="currentColor" aria-hidden="true" className={`text-rose ${className}`}>
      <path d="M1 17.5C38 7 92 5.5 148 13.5 199 21 249 22.5 299 2.5 253 25 199 26.5 147 18.5 92 10 40 10.5 1 17.5Z" />
    </svg>
  )
}
