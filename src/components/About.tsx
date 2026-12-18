import { about } from '../data/site'
import { Heading, Section } from './ui'

export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Heading title="One person, three creative skills" />
          <div className="space-y-5 text-lg leading-relaxed text-ink/80">{about.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
        </div>
        <div className="space-y-6 lg:pt-4">
          <dl className="grid grid-cols-3 gap-3">
            {about.stats.map(s => (
              <div key={s.l} className="rounded-2xl bg-white p-4 text-center">
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-display text-3xl font-extrabold text-ultra">{s.v}</dd>
                <p className="text-sm text-ink/60" aria-hidden>{s.l}</p>
              </div>
            ))}
          </dl>
          <div>
            <h3 className="mb-3 font-display text-lg font-bold">What I enjoy</h3>
            <ul className="flex flex-wrap gap-2">
              {about.interests.map(i => <li key={i} className="rounded-full border-2 border-ink/15 px-4 py-1.5 text-sm font-medium">{i}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
