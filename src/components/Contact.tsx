import { useState, type FormEvent } from 'react'
import { Mail, Send } from 'lucide-react'
import { site } from '../data/site'
import { Section } from './ui'

type Status = 'idle' | 'sending' | 'sent' | 'error'
const field = 'w-full rounded-xl border-2 border-transparent bg-white px-4 py-3 outline-none transition-colors focus:border-ultra'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
    if (!endpoint) { // No backend set: open the visitor's email app with the message filled in.
      const body = `${d.message}\n\nFrom: ${d.name} (${d.email})`
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(d.subject || 'Portfolio inquiry')}&body=${encodeURIComponent(body)}`
      setStatus('sent'); form.reset(); return
    }
    setStatus('sending')
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
      if (!res.ok) throw new Error()
      setStatus('sent'); form.reset()
    } catch { setStatus('error') }
  }
  return (
    <Section id="contact">
      <div className="grid gap-12 rounded-[2rem] bg-ink p-8 text-white md:p-14 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">Have a project in mind? Let's make it happen.</h2>
          <p className="mt-5 max-w-md text-lg text-white/70">Tell me what you need and I'll reply within one business day with ideas and a quote.</p>
          <a href={`mailto:${site.email}`} className="mt-8 inline-flex items-center gap-3 text-lg font-semibold hover:text-blush"><Mail /> {site.email}</a>
          <ul className="mt-8 flex gap-3">
            {site.socials.map(({ label, href, icon: Icon }) => (
              <li key={label}><a href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-12 w-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-blush hover:text-ink"><Icon size={20} /></a></li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} className="space-y-4 text-ink">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-white"><span className="mb-1.5 block text-sm font-medium">Name</span><input name="name" required autoComplete="name" className={`${field} text-ink`} /></label>
            <label className="block text-white"><span className="mb-1.5 block text-sm font-medium">Email</span><input name="email" type="email" required autoComplete="email" className={`${field} text-ink`} /></label>
          </div>
          <label className="block text-white"><span className="mb-1.5 block text-sm font-medium">Subject</span><input name="subject" className={`${field} text-ink`} placeholder="e.g. Logo design" /></label>
          <label className="block text-white"><span className="mb-1.5 block text-sm font-medium">Message</span><textarea name="message" required rows={5} className={`${field} resize-none text-ink`} /></label>
          <button disabled={status === 'sending'} className="inline-flex items-center gap-2 rounded-full bg-blush px-7 py-3.5 font-semibold transition-colors hover:bg-white disabled:opacity-60">
            {status === 'sending' ? 'Sending...' : 'Send message'} <Send size={18} />
          </button>
          <p role="status" aria-live="polite" className="min-h-6 text-white">
            {status === 'sent' && 'Thanks! Your message is ready to send. Check your email app or inbox.'}
            {status === 'error' && 'The message could not be sent. Please try again or email me directly.'}
          </p>
        </form>
      </div>
    </Section>
  )
}
