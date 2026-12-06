import { hook } from '../../content/site'
import { Swoosh } from '../../components/Swoosh'
import { ThreadList } from '../../components/ThreadList'

// Проблемът е по-голям, отколкото изглежда: четирите области не са отделни кутии,
// а нанизани на една нишка, защото работим по тях заедно.
export function Hook() {
  return (
    <section aria-labelledby="hook-title" className="bg-bg">
      <div className="gutter mx-auto flex max-w-6xl flex-col py-16 md:py-24">
        <h2 id="hook-title" className="max-w-[18em] text-h2">
          {hook.title}
        </h2>

        <p className="mt-5 max-w-[36em] text-body">{hook.lead}</p>

        <ThreadList items={hook.areas} className="mt-12 md:mt-16" />

        <div className="mt-12 flex flex-col gap-4 md:mt-16">
          <Swoosh className="w-32" />
          <p className="max-w-[36em] text-body">{hook.closing}</p>
        </div>
      </div>
    </section>
  )
}
