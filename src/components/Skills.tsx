import { skillGroups } from '../data/site'
import { Heading, Section } from './ui'

export default function Skills() {
  return (
    <Section id="skills" className="bg-white/60">
      <Heading title="Tools I work with" />
      <div className="grid gap-10 md:grid-cols-2">
        {skillGroups.map(g => (
          <div key={g.title} className="rounded-3xl bg-mist p-8">
            <h3 className="mb-6 font-display text-xl font-bold">{g.title}</h3>
            <ul className="space-y-5">
              {g.items.map(s => (
                <li key={s.n}>
                  <div className="mb-1.5 flex justify-between font-medium"><span>{s.n}</span><span className="text-ink/50">{s.l}%</span></div>
                  <div className="h-2 rounded-full bg-haze" role="img" aria-label={`${s.n} proficiency ${s.l}%`}>
                    <div className="h-full rounded-full bg-gradient-to-r from-ultra to-blush" style={{ width: `${s.l}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
