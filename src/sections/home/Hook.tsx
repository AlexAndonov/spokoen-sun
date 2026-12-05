import { hook } from '../../content/site'
import { Swoosh } from '../../components/Swoosh'

// Ситуациите стъпаловидно, като мисли посред нощ; под тях линията от логото и изводът.
const steps = ['', 'md:pl-[8%]', 'md:pl-[16%]', 'md:pl-[24%]']

export function Hook() {
  const [before, strong, after] = hook.conclusion
  return (
    <section aria-labelledby="hook-title" className="bg-bg">
      <div className="gutter mx-auto flex max-w-6xl flex-col py-20 md:py-28">
        <h2
          id="hook-title"
          className="soft-italic flex flex-col gap-1 font-display text-[clamp(1.75rem,1.15rem+2.6vw,3rem)] leading-[1.15] text-heading md:gap-2"
        >
          {hook.situations.map((line, i) => (
            <span key={line} className={`block ${steps[i] ?? ''}`}>
              {line}
            </span>
          ))}
        </h2>

        <div className="mt-12 flex flex-col gap-5 md:mt-16 md:ml-[24%] md:max-w-[30em]">
          <Swoosh className="w-40 md:w-52" />
          <p className="text-body">
            {before}
            <strong className="font-semibold">{strong}</strong>
            {after}
          </p>
        </div>
      </div>
    </section>
  )
}
