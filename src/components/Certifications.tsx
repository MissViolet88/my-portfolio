import { useCallback, useState } from 'react'
import { Award, Maximize2 } from 'lucide-react'
import { certifications, type Certificate } from '../data/site'
import { Heading, Modal, Section } from './ui'

export default function Certifications() {
  const [active, setActive] = useState<Certificate | null>(null)
  const close = useCallback(() => setActive(null), [])

  return (
    <Section id="certifications">
      <Heading title="Certifications & training">
        Verified credentials and technical webinars in data integration, AI, IoT, cybersecurity, and productivity.
      </Heading>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map(cert => (
          <li key={cert.id}>
            <button
              onClick={() => setActive(cert)}
              aria-label={`View certificate: ${cert.title}`}
              className="group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ultra/15"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-haze/40 p-3">
                <img src={cert.image} alt={`${cert.title} certificate`} loading="lazy" className="h-full w-full rounded-2xl object-contain transition-transform duration-300 group-hover:scale-[1.02]" />
                <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Maximize2 size={16} /></span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-sm font-medium text-ultra">
                  <span className="inline-flex items-center gap-1.5"><Award size={15} /> {cert.category}</span>
                  <span className="text-ink/50">{cert.date}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug">{cert.title}</h3>
                <p className="mt-1.5 text-sm font-medium text-ink/60">{cert.issuer}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <Modal titleId="cert-title" closeLabel="Close certificate preview" onClose={close} maxWidth="max-w-3xl">
          <div className="bg-mist/70 p-4 pt-12 sm:p-6 sm:pt-6">
            <img src={active.image} alt={`${active.title} certificate`} className="mx-auto max-h-[55vh] w-full rounded-2xl object-contain shadow-sm" />
          </div>
          <div className="p-7 md:p-9">
            <p className="inline-flex items-center gap-1.5 font-medium text-ultra"><Award size={16} /> {active.category}</p>
            <h3 id="cert-title" className="mt-1 font-display text-2xl font-extrabold md:text-3xl">{active.title}</h3>
            <p className="mt-4 leading-relaxed text-ink/80">{active.summary}</p>
            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
              <div><dt className="text-ink/50">Issued by</dt><dd className="font-semibold">{active.issuer}</dd></div>
              <div>
                <dt className="text-ink/50">{active.validUntil ? 'Validity' : 'Date'}</dt>
                <dd className="font-semibold">{active.validUntil ? `${active.date} – ${active.validUntil}` : active.date}</dd>
              </div>
              {active.speaker && <div><dt className="text-ink/50">Speaker</dt><dd className="font-semibold">{active.speaker}</dd></div>}
              {active.credentialCode && <div className="sm:col-span-2"><dt className="text-ink/50">Certification code</dt><dd className="break-all font-mono text-xs font-semibold">{active.credentialCode}</dd></div>}
            </dl>
          </div>
        </Modal>
      )}
    </Section>
  )
}
