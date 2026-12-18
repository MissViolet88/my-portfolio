import { nav, site } from '../data/site'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-bold">
          <Logo decorative className="h-8 w-8" />
          <span>{site.name}</span>
        </a>
        <nav aria-label="Footer"><ul className="flex flex-wrap justify-center gap-5 font-medium">
          {nav.map(n => <li key={n.id}><a href={`#${n.id}`} className="hover:text-ultra">{n.label}</a></li>)}
        </ul></nav>
        <ul className="flex gap-2">
          {site.socials.map(({ label, href, icon: Icon }) => (
            <li key={label}><a href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white hover:text-ultra"><Icon size={18} /></a></li>
          ))}
        </ul>
      </div>
      <p className="mt-6 text-center text-sm text-ink/60">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  )
}
