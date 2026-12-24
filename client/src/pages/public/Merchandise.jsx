import { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import Reveal from '../../components/common/Reveal.jsx'
import PageHero from '../../components/common/PageHero.jsx'
import SectionHeading from '../../components/common/SectionHeading.jsx'
import Spinner from '../../components/common/Spinner.jsx'
import Media from '../../components/common/Media.jsx'
import api from '../../services/api.js'

export default function Merchandise() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/content/public/merchandise')
      .then((r) => setItems(r.data.data || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <PageHero
        eyebrow="Official Store"
        title="Merchandise"
        subtitle="Carry a piece of ලන්තෑරුම 2027 with you. Online ordering details will be announced soon — contact us to pre-order."
      />
      <div className="mx-auto max-w-7xl px-6 pb-28">
      <div className="mt-4">
        {loading ? <Spinner /> : items.length === 0 ? (
          <div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="aspect-[4/5] overflow-hidden rounded-lg">
                    <Media src="" alt="" art="/images/gallery-placeholder.svg" className="h-full w-full object-cover" />
                  </div>
                  <h3 className="mt-4 font-display text-xl text-ivory/50">[Merch TBA]</h3>
                </Reveal>
              ))}
            </div>
            <p className="mt-10 text-center text-sm text-ivory/40">Official designs will be revealed closer to the event.</p>
          </div>
        ) : (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((m, i) => (
              <Reveal key={m._id} delay={i * 0.07}>
                <article className="group overflow-hidden rounded-xl border border-white/5 bg-charcoal/30 transition hover:border-gold/30">
                  <div className="aspect-[4/3] overflow-hidden bg-charcoal">
                    <Media src={m.image} art="/images/gallery-placeholder.svg" alt={m.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gold/70">{m.category}</span>
                    <h3 className="mt-2 font-display text-2xl text-ivory">{m.nameSi || m.name}</h3>
                    {m.nameSi && <p className="text-sm text-ivory/50">{m.name}</p>}
                    <p className="mt-3 min-h-[3.5rem] text-sm leading-relaxed text-ivory/55">{m.description || '[Placeholder] Product description coming soon.'}</p>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="font-display text-xl text-gold">LKR {m.price?.toLocaleString()}</span>
                      {m.sizes?.length > 0 && (
                        <span className="text-xs text-ivory/40">Sizes: {m.sizes.join(', ')}</span>
                      )}
                    </div>
                    <a
                      href="mailto:contact@lantharuma.example?subject=Merchandise%20 enquiry"
                      className="mt-5 flex items-center justify-center gap-2 rounded-full bg-gold/10 py-3 text-xs font-semibold uppercase tracking-widest text-gold transition hover:bg-gold hover:text-midnight"
                    >
                      <Mail size={14} /> Enquire to Order
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <Reveal className="mt-4">
        <SectionHeading title="Ordering Information" />
        <div className="mx-auto max-w-3xl space-y-4 text-center text-ivory/60">
          <p>[Placeholder] Online payments are not yet enabled for this event.</p>
          <p>To place an order, email <a className="text-gold hover:underline" href="mailto:contact@lantharuma.example">contact@lantharuma.example</a> with the item name, size and quantity. Our team will confirm availability and payment details.</p>
        </div>
      </Reveal>
      </div>
    </div>
  )
}
