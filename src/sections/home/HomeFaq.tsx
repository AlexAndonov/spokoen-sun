import { homeFaq } from '../../content/site'
import { Faq } from '../../components/Faq'

export function HomeFaq() {
  return (
    <section id="vaprosi" aria-labelledby="faq-title" className="border-t border-hairline">
      <div className="gutter mx-auto grid max-w-6xl gap-8 py-16 md:grid-cols-12 md:gap-12 md:py-24">
        <h2 id="faq-title" className="text-h2 md:col-span-4">
          Въпроси, които родителите задават
        </h2>
        <div className="min-w-0 md:col-span-8 md:pt-2">
          <Faq items={homeFaq} />
        </div>
      </div>
    </section>
  )
}
