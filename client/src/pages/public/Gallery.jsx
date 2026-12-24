import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import Reveal from '../../components/common/Reveal.jsx'
import PageHero from '../../components/common/PageHero.jsx'
import Spinner from '../../components/common/Spinner.jsx'
import Media from '../../components/common/Media.jsx'
import api from '../../services/api.js'

export default function Gallery() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    api.get('/content/public/gallery')
      .then((r) => setItems(r.data.data || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(
    () => ['All', ...new Set(items.map((i) => i.category).filter(Boolean))],
    [items]
  )
  const filtered = filter === 'All' ? items : items.filter((i) => i.category === filter)

  const open = (item) => setLightbox(item)
  const step = (dir) => {
    const idx = filtered.findIndex((i) => i._id === lightbox?._id)
    const next = filtered[(idx + dir + filtered.length) % filtered.length]
    setLightbox(next)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (!lightbox) return
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div>
      <PageHero eyebrow="Moments" title="Gallery" subtitle="Photos and films from the world of ලන්තෑරුම." />
      <div className="mx-auto max-w-7xl px-6 pb-28">
      {categories.length > 1 && (
        <Reveal className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-5 py-2 text-sm transition ${
                filter === c ? 'bg-gold font-semibold text-midnight' : 'border border-white/15 text-ivory/60 hover:border-gold/50 hover:text-ivory'
              }`}
            >
              {c}
            </button>
          ))}
        </Reveal>
      )}

      <div className="mt-14">
        {loading ? <Spinner /> : filtered.length === 0 ? (
          <div>
            <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="break-inside-avoid overflow-hidden rounded-lg">
                  <Media src="" alt="" art="/images/gallery-placeholder.svg" className={`w-full object-cover ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`} />
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-sm text-ivory/40">Photos and videos from ලන්තෑරුම will appear here.</p>
          </div>
        ) : (
          <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
            {filtered.map((item, i) => (
              <motion.button
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                onClick={() => open(item)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-lg bg-charcoal text-left"
              >
                <Media
                  src={item.thumbnail || item.url}
                  art="/images/gallery-placeholder.svg"
                  alt={item.title}
                  type={item.mediaType}
                  className="w-full object-cover transition duration-700 group-hover:scale-105"
                />
                {item.mediaType === 'video' && (
                  <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-midnight/70 text-gold backdrop-blur">
                    <Play size={14} fill="currentColor" />
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/90 to-transparent p-4 pt-10 text-left opacity-0 transition group-hover:opacity-100">
                  <span className="block text-sm text-ivory">{item.title || item.category}</span>
                  <span className="text-[10px] uppercase tracking-widest text-gold">{item.category}</span>
                </span>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-midnight/95 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute right-5 top-5 text-ivory/70 hover:text-gold" onClick={() => setLightbox(null)} aria-label="Close">
              <X size={28} />
            </button>
            {filtered.length > 1 && (
              <>
                <button className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/15 p-3 text-ivory/70 hover:border-gold hover:text-gold" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous">
                  <ChevronLeft size={22} />
                </button>
                <button className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/15 p-3 text-ivory/70 hover:border-gold hover:text-gold" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next">
                  <ChevronRight size={22} />
                </button>
              </>
            )}
            <motion.div
              key={lightbox._id}
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Media
                src={lightbox.url}
                alt={lightbox.title}
                type={lightbox.mediaType}
                controls={lightbox.mediaType === 'video'}
                className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
              />
              <div className="mt-4 text-center">
                <p className="font-display text-xl text-ivory">{lightbox.title || 'Untitled'}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-gold">{lightbox.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  )
}
