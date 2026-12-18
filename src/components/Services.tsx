import { Check } from 'lucide-react'
import { services } from '../data/site'
import { Heading, Section } from './ui'

export default function Services() {
  return (
    <Section id="services" className="bg-white/60">
      <Heading title="What I can do for your business">Pick one service or combine them into a complete brand and online presence.</Heading>
      <div className="grid gap-5 md:grid-cols-2">
        {services.map(({ icon: Icon, title, text, points }) => (
          <article key={title} className="group rounded-3xl bg-mist p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-ink hover:text-white">
            <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-white text-ultra transition-colors group-hover:bg-ultra group-hover:text-white"><Icon /></span>
            <h3 className="font-display text-2xl font-bold">{title}</h3>
            <p className="mt-2 text-ink/70 transition-colors group-hover:text-white/75">{text}</p>
            <ul className="mt-5 space-y-2">
              {points.map(p => <li key={p} className="flex items-center gap-2 text-sm font-medium"><Check size={16} className="text-ultra group-hover:text-blush" />{p}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
