import { hook } from '../../content/site'
import { Swoosh } from '../../components/Swoosh'

// Думите на Радостина, че проблемът обикновено е по-голям, отколкото родителите мислят, като едър центриран цитат.
export function Hook() {
  return (
    <section aria-labelledby="hook-title" className="bg-bg">
      <div className="gutter mx-auto flex max-w-5xl flex-col items-center py-14 text-center md:py-32">
        {/* Цитатът е и заглавието на секцията (без отделно видимо заглавие). */}
        <h2 id="hook-title" className="max-w-[20em] text-[clamp(1.625rem,1.15rem+2.2vw,2.75rem)] leading-[1.2]">
          „{hook.quote}“
        </h2>

        <div className="mt-8 flex flex-col items-center gap-4 md:mt-16 md:gap-5">
          <Swoosh className="w-28" />
          <p className="max-w-[30em] text-body text-muted">{hook.follow}</p>
        </div>
      </div>
    </section>
  )
}
