import { workProcess } from '../../content/site'
import { Swoosh } from '../../components/Swoosh'
import { ThreadList } from '../../components/ThreadList'

// Стъпките са нанизани на същата нишка като „Често проблемът е по-голям“, тук с номера, защото редът има значение.
export function HowIWork() {
  return (
    <section id="kak-rabotya" aria-labelledby="how-title" className="bg-bg">
      <div className="gutter mx-auto flex max-w-6xl flex-col py-16 md:py-24">
        <h2 id="how-title" className="text-h2">
          {workProcess.title}
        </h2>

        <ThreadList items={workProcess.steps} numbered className="mt-12 md:mt-16" />

        <div className="mt-12 flex flex-col gap-4 md:mt-16">
          <Swoosh className="w-32" />
          <p className="max-w-[36em] text-muted">{workProcess.note}</p>
        </div>
      </div>
    </section>
  )
}
