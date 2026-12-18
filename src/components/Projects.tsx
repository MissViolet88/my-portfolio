import { useCallback, useMemo, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { categories, projects, type Category, type Project } from '../data/site'
import { Heading, Section } from './ui'
import ProjectModal from './ProjectModal'

export function Cover({ p, className = '' }: { p: Project; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})` }}>
      {p.image
        ? <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
        : <span aria-hidden className="absolute -bottom-6 -left-2 font-display text-[9rem] font-extrabold leading-none text-white/25">{p.title[0]}</span>}
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'All'>('All')
  const [active, setActive] = useState<Project | null>(null)
  const list = useMemo(() => projects.filter(p => filter === 'All' || p.category === filter), [filter])
  const close = useCallback(() => setActive(null), [])
  return (
    <Section id="work">
      <Heading title="Selected work">Sample projects shown here. Open any card for the full story.</Heading>
      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
        {(['All', ...categories] as const).map(c => (
          <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
            className={`rounded-full px-5 py-2 font-medium transition-colors ${filter === c ? 'bg-ink text-white' : 'bg-white hover:bg-haze'}`}>{c}</button>
        ))}
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(p => (
          <li key={p.id}>
            <button onClick={() => setActive(p)} aria-label={`View details: ${p.title}`} className="group block w-full overflow-hidden rounded-3xl bg-white text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ultra/15">
              <div className="relative">
                <Cover p={p} className="aspect-[4/3]" />
                <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Maximize2 size={16} /></span>
              </div>
              <div className="p-6">
                <p className="text-sm font-medium text-ultra">{p.category}</p>
                <h3 className="mt-1 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-ink/70">{p.description}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
      {active && <ProjectModal project={active} onClose={close} />}
    </Section>
  )
}
