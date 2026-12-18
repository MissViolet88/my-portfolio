import { useEffect, useRef, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function Section({ id, className = '', children }: { id: string; className?: string; children: ReactNode }) {
  return <section id={id} className={`scroll-mt-16 py-20 md:py-28 ${className}`}><div className="mx-auto max-w-6xl px-5">{children}</div></section>
}

export function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-lg text-ink/70">{children}</p>}
    </div>
  )
}

export function Button({ variant = 'primary', className = '', ...p }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: 'primary' | 'ghost' }) {
  const v = variant === 'primary'
    ? 'bg-ink text-white hover:bg-ultra'
    : 'border-2 border-ink/20 hover:border-ink hover:bg-white'
  return <a {...p} className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors ${v} ${className}`} />
}

/** Accessible modal dialog with Escape-key, scroll-lock, and focus restoration. */
export function Modal({ titleId, closeLabel, onClose, maxWidth = 'max-w-2xl', children }: {
  titleId: string; closeLabel: string; onClose: () => void; maxWidth?: string; children: ReactNode
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); prev?.focus() }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4 backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={e => e.stopPropagation()} className={`animate-pop relative max-h-[92vh] w-full ${maxWidth} overflow-y-auto rounded-3xl bg-white`}>
        <button ref={closeRef} onClick={onClose} aria-label={closeLabel} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-sm hover:bg-white"><X size={20} /></button>
        {children}
      </div>
    </div>
  )
}
