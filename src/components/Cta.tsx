import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { ServiceSlug } from '../content/site'
import { track } from '../lib/analytics'

type BookButtonProps = {
  placement: string
  service?: ServiceSlug
  size?: 'md' | 'sm'
  className?: string
  children?: ReactNode
}

const sizes = {
  md: 'min-h-13 px-7 text-[1.0625rem]',
  sm: 'min-h-11 px-4 text-small',
}

export function BookButton({
  placement,
  service,
  size = 'md',
  className = '',
  children = 'Безплатен разговор',
}: BookButtonProps) {
  const to = service ? `/?service=${service}#razgovor` : '/#razgovor'
  return (
    <Link
      to={to}
      onClick={() => track('booking_clicked', service ? { placement, service } : { placement })}
      className={`inline-flex items-center justify-center rounded-full bg-accent font-semibold whitespace-nowrap text-on-accent no-underline hover:bg-accent-hover focus-visible:outline-ink ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  )
}
