import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { ServiceSlug } from '../content/site'
import { track } from '../lib/analytics'

type BookButtonProps = {
  placement: string
  service?: ServiceSlug
  size?: 'lg' | 'md' | 'sm'
  className?: string
  children?: ReactNode
}

const sizes = {
  // За най-важните места, където родителят решава да се запише (напр. под картите с услугите).
  lg: 'min-h-15 px-8 text-[1.125rem] sm:px-11 sm:text-[1.25rem]',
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
      onClick={(e) => {
        // TODO: бутоните засега не водят никъде. Да се реши с Радостина как клиентите запазват час
        // (телефон, Viber, форма) и да се смени `to`, след което да се махне preventDefault.
        e.preventDefault()
        track('booking_clicked', service ? { placement, service } : { placement })
      }}
      className={`inline-flex items-center justify-center rounded-full bg-accent font-semibold whitespace-nowrap text-on-accent no-underline transition-[background-color,scale] duration-150 ease-(--ease-out) hover:bg-accent-hover active:scale-97 motion-reduce:active:scale-100 focus-visible:outline-ink ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  )
}
