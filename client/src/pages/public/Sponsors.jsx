import { useEffect, useState } from 'react'
import { ExternalLink, Handshake } from 'lucide-react'
import Reveal from '../../components/common/Reveal.jsx'
import PageHero from '../../components/common/PageHero.jsx'
import SectionHeading from '../../components/common/SectionHeading.jsx'
import Spinner from '../../components/common/Spinner.jsx'
import api from '../../services/api.js'

const tierOrder = ['platinum', 'gold', 'silver', 'partner', 'media']
const tierLabel = { platinum: 'Platinum', gold: 'Gold', silver: 'Silver', partner: 'Partners', media: 'Media Partners' }

export default function Sponsors() {
  const [sponsors, setSponsors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/content/public/sponsors')
      .then((r) => setSponsors(r.data.data || []))
      .catch(() => setSponsors([]))
      .finally(() => setLoading(false))
  }, [])

  const tiers = tierOrder.map((t) => ({
    tier: t,
    items: sponsors.filter((s) => s.tier === t),
  })).filter((g) => g.items.length > 0)

  return (
    <div>
      <PageHero
        eyebrow="Supporters"
        title="Sponsors"
        subtitle="ලන්තෑරුම 2027 is made possible by the generous support of our partners. Interested in partnering with us?"
      />
      <div className="mx-auto max-w-7xl px-6 pb-28">
      <Reveal className="text-center">
        <a href="mailto:contact@lantharuma.example" className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-gold transition hover:bg-gold hover:text-midnight">
          <Handshake size={16} /> Become a Sponsor
        </a>
      </Reveal>

      {loading ? <Spinner /> : sponsors.length === 0 ? (
        <div className="mt-20 rounded-xl border border-gold/15 bg-charcoal/30 py-24 text-center">
          <p className="font-display text-3xl text-ivory/50">Partner logos coming soon</p>
          <p className="mt-3 text-sm text-ivory/40">Sponsor announcements will appear here.</p>
        </div>
      ) : (
        tiers.map(({ tier, items }) => (
          <section key={tier} className="mt-20">
            <SectionHeading title={tierLabel[tier] || tier} />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((s, i) => (
                <Reveal key={s._id} delay={i * 0.07}>
                  <div className="group flex h-full flex-col items-center rounded-xl border border-white/5 bg-charcoal/30 p-8 text-center transition hover:border-gold/30">
                    {s.logo ? (
                      <img src={s.logo} alt={s.name} className="h-20 w-auto max-w-full object-contain" />
                    ) : (
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/10 font-display text-3xl text-gold">{s.name?.[0]}</div>
                    )}
                    <h3 className="mt-5 font-display text-2xl text-ivory">{s.name}</h3>
                    {s.description && <p className="mt-2 text-sm text-ivory/50">{s.description}</p>}
                    {s.website && (
                      <a href={s.website} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gold/80 hover:text-gold">
                        Visit <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        ))
      )}
      </div>
    </div>
  )
}
