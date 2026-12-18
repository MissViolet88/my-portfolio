import { site } from '../data/site'

/** Custom AJ geometric monogram mark synced with public/logo.svg. */
export default function Logo({ className = 'h-9 w-9', decorative = false }: { className?: string; decorative?: boolean }) {
  return (
    <img
      src="/logo.svg"
      alt={decorative ? '' : `${site.initials} logo`}
      aria-hidden={decorative || undefined}
      className={`rounded-[28%] shadow-sm shadow-ultra/25 ${className}`}
    />
  )
}
