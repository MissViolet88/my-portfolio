import { ArrowDown, Mail } from 'lucide-react'
import { site } from '../data/site'
import { Button } from './ui'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 md:pt-36">
      <div aria-hidden className="absolute -right-32 top-10 h-[34rem] w-[34rem] rounded-full bg-gradient-to-br from-ultra/30 via-blush/40 to-transparent blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="animate-rise">
          <p className="mb-5 text-lg font-medium text-ultra">Hi, I'm {site.name.split(' ')[0]}. I'm a</p>
          <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl xl:text-8xl">{site.name}</h1>
          <p className="mt-6 font-display text-xl font-bold md:text-2xl">{site.title}</p>
          <p className="mt-1 text-ink/60">{site.subtitles.join(' and ')}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">{site.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#work">Explore my work <ArrowDown size={18} /></Button>
            <Button href="#contact" variant="ghost"><Mail size={18} /> Contact me</Button>
          </div>
        </div>
        <div className="animate-rise mx-auto w-full max-w-sm [animation-delay:200ms]">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-t-full bg-gradient-to-br from-ultra via-[#7a5cff] to-blush shadow-2xl shadow-ultra/20">
              {site.photo
                ? <img src={site.photo} alt={`Portrait of ${site.name}`} className="h-full w-full object-cover" />
                : <div className="grid h-full place-items-center font-display text-9xl font-extrabold text-white/90" aria-label={`${site.name} monogram`}>{site.initials}</div>}
            </div>
            <span className="animate-float absolute -left-4 top-1/3 rounded-2xl bg-white px-4 py-2 font-semibold shadow-lg">Design</span>
            <span className="animate-float absolute -right-3 top-1/2 rounded-2xl bg-ink px-4 py-2 font-semibold text-white shadow-lg [animation-delay:1.5s]">Video</span>
            <span className="animate-float absolute -bottom-3 left-10 rounded-2xl bg-blush px-4 py-2 font-semibold shadow-lg [animation-delay:3s]">Web</span>
          </div>
        </div>
      </div>
    </section>
  )
}
