import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { CalendarDays, MapPin } from 'lucide-react'
import Reveal from '../../components/common/Reveal.jsx'
import PageHero from '../../components/common/PageHero.jsx'
import Spinner from '../../components/common/Spinner.jsx'
import Media from '../../components/common/Media.jsx'
import api from '../../services/api.js'

export default function Performances() {
  const { event } = useOutletContext() || {}
  const [performers, setPerformers] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('All')

  useEffect(() => {
    api.get('/content/public/performers')
      .then((r) => setPerformers(r.data.data || []))
      .catch(() => setPerformers([]))
      .finally(() => setLoading(false))
  }, [])

  const categories = ['All', ...new Set(performers.map((p) => p.category).filter(Boolean))]
  const filtered = category === 'All' ? performers : performers.filter((p) => p.category === category)

  return (
    <div>
      <PageHero
        eyebrow="The Stage"
        title="Performances"
        subtitle={`${event?.venue ? `At ${event.venue}. ` : ''}Line-ups and schedules will be announced as they are confirmed.`}
      />
      <div className="mx-auto max-w-7xl px-6 pb-28">
      {categories.length > 1 && (
        <Reveal className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-5 py-2 text-sm transition ${
                category === c ? 'bg-gold text-midnight font-semibold' : 'border border-white/15 text-ivory/60 hover:border-gold/50 hover:text-ivory'
              }`}
            >
              {c}
            </button>
          ))}
        </Reveal>
      )}

      <div className="mt-16">
        {loading ? <Spinner /> : filtered.length === 0 ? (
          <div className="rounded-xl border border-gold/15 bg-charcoal/30 py-24 text-center">
            <p className="font-display text-3xl text-ivory/50">The stage awaits its artists</p>
            <p className="mt-3 text-sm text-ivory/40">Performer profiles will be published here soon.</p>
          </div>
        ) : (
          <div className="space-y-20">
            {filtered.map((p, i) => (
              <Reveal key={p._id}>
                <article className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-charcoal">
                    <Media src={p.image} art="/images/portrait-placeholder.svg" alt={p.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-[0.35em] text-gold">{p.category}</span>
                    <h2 className="mt-3 font-display text-4xl font-medium text-ivory md:text-5xl">{p.nameSi || p.name}</h2>
                    {p.nameSi && <p className="mt-1 text-lg text-ivory/50">{p.name}</p>}
                    <div className="gold-rule mt-6 !w-16" />
                    <p className="mt-6 leading-relaxed text-ivory/65">
                      {p.bioSi || p.bio || '[Placeholder] Artist profile coming soon.'}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-6 text-sm text-ivory/50">
                      {p.performanceDate && (
                        <span className="flex items-center gap-2"><CalendarDays size={15} className="text-gold" /> {new Date(p.performanceDate).toLocaleDateString()}</span>
                      )}
                      {p.stage && <span className="flex items-center gap-2"><MapPin size={15} className="text-gold" /> {p.stage}</span>}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
      </div>
    </div>
  )
}
