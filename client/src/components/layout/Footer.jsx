import { Link } from 'react-router-dom'
import { Facebook, Instagram, Youtube, Music2, Mail, Phone, MapPin } from 'lucide-react'

const socials = [
  { icon: Facebook, label: 'Facebook', key: 'facebook' },
  { icon: Instagram, label: 'Instagram', key: 'instagram' },
  { icon: Youtube, label: 'YouTube', key: 'youtube' },
  { icon: Music2, label: 'TikTok', key: 'tiktok' },
]

export default function Footer({ event }) {
  const links = event?.socialLinks || {}
  return (
    <footer className="border-t border-gold/15 bg-charcoal/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo/logo.svg" alt="logo" className="h-12 w-12 rounded-full object-contain" onError={(e) => (e.target.style.display = 'none')} />
            <div>
              <p className="font-display text-2xl text-ivory">ලන්තෑරුම 2027</p>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">An SLIIT University Event</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/50">
            {event?.tagline || '[Placeholder] A celebration of culture, music and community.'}
          </p>
        </div>

        <div>
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Explore</h4>
          <ul className="space-y-3 text-sm text-ivory/60">
            {[
              ['/', 'Home'], ['/about', 'About'], ['/performances', 'Performances'],
              ['/gallery', 'Gallery'], ['/sponsors', 'Sponsors'], ['/merchandise', 'Merchandise'],
            ].map(([to, label]) => (
              <li key={to}><Link to={to} className="transition hover:text-gold">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Connect</h4>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, label, key }) =>
              links[key] ? (
                <a key={key} href={links[key]} target="_blank" rel="noreferrer" aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 text-ivory/60 transition hover:border-gold hover:text-gold">
                  <Icon size={17} />
                </a>
              ) : (
                <span key={key} title={`${label} – link coming soon`} className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full border border-white/10 text-ivory/25">
                  <Icon size={17} />
                </span>
              )
            )}
          </div>
          <ul className="mt-6 space-y-3 text-sm text-ivory/60">
            {event?.contactEmail && (
              <li className="flex items-center gap-3"><Mail size={15} className="text-gold/60" /> {event.contactEmail}</li>
            )}
            {event?.contactPhone && (
              <li className="flex items-center gap-3"><Phone size={15} className="text-gold/60" /> {event.contactPhone}</li>
            )}
            {event?.venue && (
              <li className="flex items-center gap-3"><MapPin size={15} className="text-gold/60" /> {event.venue}</li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-ivory/35">
        © {new Date().getFullYear()} ලන්තෑරුම 2027 · SLIIT University Event · All rights reserved
      </div>
    </footer>
  )
}
