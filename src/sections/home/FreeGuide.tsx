import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { freeGuide } from '../../content/site'
import { ExampleTag } from '../../components/ExampleTag'
import { PhotoPlaceholder } from '../../components/PhotoPlaceholder'
import { isValidEmail, subscribeToGuide } from '../../lib/guide'

type Status = 'idle' | 'sending' | 'sent'

export function FreeGuide() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const id = useId()

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setError('Моля, въведете имейл адрес, например ime@primer.bg.')
      return
    }
    setError('')
    setStatus('sending')
    await subscribeToGuide(email.trim())
    setStatus('sent')
  }

  return (
    <section id="narachnik" aria-labelledby="free-guide-title" className="border-t border-hairline">
      <div className="gutter mx-auto py-16 md:py-24 max-w-6xl">
        <div className="grid gap-10 rounded-md border border-hairline bg-card p-6 md:grid-cols-12 md:gap-12 md:p-12">
          <div className="hidden md:col-span-4 md:block">
            <PhotoPlaceholder alt="Корица на безплатния наръчник за лягане" caption="Корица на наръчника" className="aspect-[3/4]" />
          </div>

          <div className="flex min-w-0 flex-col items-start gap-5 md:col-span-8">
            <h2 id="free-guide-title" className="text-h2">
              {freeGuide.title}
            </h2>
            <ExampleTag>Примерен наръчник</ExampleTag>
            <p className="max-w-[34em]">{freeGuide.lead}</p>
            <ul className="flex flex-col gap-2 text-small">
              {freeGuide.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden="true" className="text-link">
                    —
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            {status === 'sent' ? (
              <div role="status" className="flex w-full max-w-[30em] flex-col gap-2 rounded-md bg-accent-soft p-5">
                <p className="font-semibold">Благодарим ви. Наръчникът пътува към {email.trim()}.</p>
                <p className="text-small text-muted">Само демо: засега не се изпраща имейл.</p>
              </div>
            ) : (
              <form noValidate onSubmit={submit} className="flex w-full max-w-[30em] flex-col gap-3">
                <label htmlFor={`${id}-email`} className="text-small font-semibold">
                  Имейл адрес
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id={`${id}-email`}
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={`${error ? `${id}-error ` : ''}${id}-consent`}
                    className="min-h-12 min-w-0 flex-1 rounded-sm border border-muted bg-card px-4 text-body text-ink placeholder:text-muted"
                    placeholder="ime@primer.bg"
                  />
                  {/* Tertiary action: outlined, so it never competes with "Book a free call". */}
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="min-h-12 shrink-0 rounded-full border border-link px-6 font-semibold text-link hover:bg-accent-soft disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Изпращане…' : 'Изпратете ми наръчника'}
                  </button>
                </div>
                {error && (
                  <p id={`${id}-error`} className="text-small font-semibold text-ink">
                    {error}
                  </p>
                )}
                <p id={`${id}-consent`} className="text-small text-muted">
                  {freeGuide.consent} {freeGuide.unsubscribe} <Link to="/poveritelnost">Политика за поверителност</Link>.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
