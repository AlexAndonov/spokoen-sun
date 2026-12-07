import { useEffect, useRef, useState } from 'react'
import { about } from '../../content/site'
import { Photo } from '../../components/Photo'

type Certificate = (typeof about.certificates)[number]

const [story, ...beliefs] = about.parts
const [certificate, certificateEn] = about.certificates

function Part({ part }: { part: (typeof about.parts)[number] }) {
  return (
    <div className="flex min-w-0 flex-col gap-3 pt-3">
      <h3 className="text-h3 font-bold">{part.title}</h3>
      {part.paragraphs.map((p) => (
        <p key={p} className="max-w-[34em]">
          {p}
        </p>
      ))}
    </div>
  )
}

function CertificateDialog({ item, onClose }: { item: Certificate | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (item && !dialog.open) dialog.showModal()
    if (!item && dialog.open) dialog.close()
  }, [item])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      aria-label={about.certificatesTitle}
      className="review-dialog m-auto max-w-none overflow-visible border-0 bg-transparent p-0"
    >
      {item && (
        <div className="relative">
          <img
            src={item.src}
            alt={item.alt}
            width={1358}
            height={960}
            className="block h-auto w-[min(60rem,calc(100vw-2rem),calc((100dvh-8rem)*1358/960))] rounded-md"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Затвори"
            className="absolute right-0 bottom-full mb-2 grid size-11 place-items-center rounded-full bg-card text-ink hover:bg-surface"
          >
            <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </dialog>
  )
}

export function About() {
  const [open, setOpen] = useState<Certificate | null>(null)

  return (
    <section id="za-men" aria-labelledby="about-title" className="bg-surface">
      <div className="gutter mx-auto flex max-w-6xl flex-col gap-10 py-12 md:gap-16 md:py-24">
        <div className="grid gap-y-6 md:grid-cols-12 md:grid-rows-[auto_1fr_auto] md:items-start md:gap-x-12 md:gap-y-6">
          <div className="flex min-w-0 flex-col gap-4 md:col-span-7 md:col-start-6 md:row-start-1 md:gap-6 md:self-center lg:self-start">
            <h2 id="about-title" className="text-h2">
              {about.title}
            </h2>
            <p className="max-w-[34em]">{about.intro}</p>
          </div>

          <div className="my-2 md:my-0 md:col-span-5 md:col-start-1 md:row-start-1 lg:row-span-2 lg:relative lg:self-stretch">
            <Photo
              src={about.photo}
              alt={about.photoAlt}
              caption={about.photoCaption}
              className="aspect-[4/5] object-[56%_50%] md:object-[46%_50%] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
            />
          </div>

          <div className="min-w-0 md:col-span-12 md:row-start-2 lg:col-span-7 lg:col-start-6">
            <Part part={story} />
          </div>

          <div className="flex min-w-0 flex-col gap-6 md:col-span-6 md:row-start-3 md:pt-6">
            {beliefs.map((part) => (
              <Part key={part.title} part={part} />
            ))}
          </div>

          <div className="flex min-w-0 flex-col items-start gap-4 pt-3 md:col-span-6 md:row-start-3 md:pt-9">
            <h3 className="text-h3 font-bold">{about.certificatesTitle}</h3>
            <button type="button" onClick={() => setOpen(certificate)} aria-haspopup="dialog" className="block w-full cursor-zoom-in">
              <Photo src={certificate.src} alt={certificate.alt} caption="Сертификат" className="aspect-[1358/960] transition-opacity hover:opacity-90" />
              <span className="sr-only"> (увеличи)</span>
            </button>
            <button
              type="button"
              onClick={() => setOpen(certificateEn)}
              aria-haspopup="dialog"
              className="inline-flex min-h-11 items-center text-small font-semibold text-link hover:underline"
            >
              Виж на английски
            </button>
          </div>
        </div>
      </div>

      <CertificateDialog item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
