import { ImageOff } from 'lucide-react'

// Elegant placeholder shown when no real media URL is available yet.
// Pass `art` (path to an SVG/PNG in /public) for a richer temporary visual.
export default function PlaceholderMedia({ label = 'Media coming soon', className = '', icon: Icon = ImageOff, art }) {
  if (art) {
    return (
      <div className={`relative overflow-hidden bg-charcoal/60 ${className}`}>
        <img src={art} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-midnight/60 px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-gold/90 backdrop-blur">
          {label}
        </div>
      </div>
    )
  }
  return (
    <div className={`flex items-center justify-center bg-charcoal/60 ${className}`}>
      <div className="text-center">
        <Icon className="mx-auto mb-3 h-8 w-8 text-gold/40" strokeWidth={1.25} />
        <p className="text-xs uppercase tracking-[0.25em] text-ivory/35">{label}</p>
      </div>
    </div>
  )
}
