import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { ServiceSlug } from '../content/site'
import { track } from '../lib/analytics'

/*
  The three calls to action, in order of importance:
  BookButton (primary), QuizLink (secondary), GuideLink (tertiary).
  The primary button is never animated.
*/

type BookButtonProps = {
  /** Where on the site the button sits, for analytics. */
  placement: string
  /** Preselects a service in the scheduler. Only the service travels in the URL. */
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

export function QuizLink({ className = '' }: { className?: string }) {
  return (
    <Link to="/vaprosnik" className={`inline-block py-2.5 text-[1.0625rem] font-semibold text-link ${className}`}>
      Не знаете коя услуга е за вас? Отговорете на 4 въпроса <span aria-hidden="true">→</span>
    </Link>
  )
}

export function GuideLink({ className = '' }: { className?: string }) {
  return (
    <Link to="/#narachnik" className={`inline-flex min-h-11 items-center text-small text-muted ${className}`}>
      Вземете безплатния наръчник за лягане
    </Link>
  )
}
