import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, site } from '../data/site'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])
  const link = 'rounded-full px-4 py-2 font-medium transition-colors hover:bg-white'
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all ${scrolled || open ? 'bg-mist/85 shadow-sm backdrop-blur-lg' : ''}`}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="group flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
          <Logo decorative className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105" />
          <span>{site.name.split(' ').slice(0, 2).join(' ')}<span className="text-ultra">.</span></span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {nav.map(n => <li key={n.id}><a href={`#${n.id}`} className={link}>{n.label}</a></li>)}
        </ul>
        <a href="#contact" className="hidden rounded-full bg-ink px-5 py-2 font-semibold text-white transition-colors hover:bg-ultra md:block">Hire me</a>
        <button className="rounded-full p-2 hover:bg-white md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(o => !o)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="animate-pop mx-5 mb-4 grid gap-1 rounded-2xl bg-white p-3 shadow-lg md:hidden">
          {nav.map(n => <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-lg font-medium hover:bg-mist">{n.label}</a></li>)}
        </ul>
      )}
    </header>
  )
}
