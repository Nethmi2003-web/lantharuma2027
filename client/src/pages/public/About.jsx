import { useOutletContext } from 'react-router-dom'
import { CalendarDays, MapPin, Mail, Phone } from 'lucide-react'
import Reveal from '../../components/common/Reveal.jsx'
import PageHero from '../../components/common/PageHero.jsx'
import SectionHeading from '../../components/common/SectionHeading.jsx'
import Media from '../../components/common/Media.jsx'

export default function About() {
  const { event } = useOutletContext() || {}

  return (
    <div>
      <PageHero
        eyebrow="Our Story"
        title="ලන්තෑරුම"
        subtitle="2027 · An SLIIT University Event"
      />

      <div className="mx-auto max-w-5xl px-6 pb-28">
        <Reveal>
          {event?.heroImage ? (
            <div className="relative aspect-[21/9] overflow-hidden rounded-xl">
              <Media src={event.heroImage} alt="" className="h-full w-full object-cover" />
            </div>
          ) : (
            <div className="relative aspect-[21/9] overflow-hidden rounded-xl">
              <img src="/images/hero-fallback.svg" alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-midnight/30" />
              <p className="absolute bottom-5 left-6 text-xs uppercase tracking-[0.3em] text-gold/80">Event imagery coming soon</p>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1} className="mt-16 space-y-6 text-lg leading-relaxed text-ivory/70">
          <p>
            {event?.description || '[Placeholder] ලන්තෑරුම — "the lantern house" — is an annual celebration hosted by SLIIT that brings together Sri Lanka\'s vibrant performing arts, music and cultural heritage under one roof.'}
          </p>
          {event?.descriptionSi && <p className="font-display text-xl italic text-ivory/80">{event.descriptionSi}</p>}
          <p>
            [Placeholder] What began as a student initiative has grown into one of the island\'s most anticipated cultural gatherings — a night where lanterns line the pathways, stages come alive with song and dance, and the whole community gathers to celebrate together.
          </p>
          <p>
            [Placeholder] Details of the 2027 programme, artists and schedule will be announced here as they are confirmed by the organizing committee.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-20">
          <SectionHeading eyebrow="Details" title="Event Information" />
          <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
            {[
              { icon: CalendarDays, label: 'Date', value: event?.date ? new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '[To be announced]' },
              { icon: MapPin, label: 'Venue', value: event?.venue || '[To be announced]' },
              { icon: Mail, label: 'Email', value: event?.contactEmail || '[To be announced]' },
              { icon: Phone, label: 'Phone', value: event?.contactPhone || '[To be announced]' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 rounded-lg border border-white/5 bg-charcoal/30 p-5">
                <Icon size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-ivory/40">{label}</p>
                  <p className="mt-1 text-ivory/85">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  )
}
