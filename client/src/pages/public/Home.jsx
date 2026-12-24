import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowDown, CalendarDays, MapPin, Sparkles, Ticket } from 'lucide-react'
import Reveal from '../../components/common/Reveal.jsx'
import SectionHeading from '../../components/common/SectionHeading.jsx'
import Media from '../../components/common/Media.jsx'
import Spinner from '../../components/common/Spinner.jsx'
import api from '../../services/api.js'

const MARQUEE = ['ලන්තෑරුම', 'LANTHARUMA', '2027', 'සංගීතය', 'සම්ප්‍රදාය', 'ආලෝකය', 'උත්සවය', 'ආහාර', 'TRADITION', 'LIGHT', 'FEAST']

function Countdown({ target }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  if (!target) return null
  const diff = Math.max(0, new Date(target).getTime() - now)
  const cells = [
    [Math.floor(diff / 86400000), 'Days'],
    [Math.floor((diff % 86400000) / 3600000), 'Hours'],
    [Math.floor((diff % 3600000) / 60000), 'Minutes'],
    [Math.floor((diff % 60000) / 1000), 'Seconds'],
  ]
  return (
    <div className="flex gap-5 sm:gap-10">
      {cells.map(([v, label]) => (
        <div key={label} className="text-center">
          <div className="font-display text-4xl font-semibold tabular-nums text-gold md:text-6xl">
            {String(v).padStart(2, '0')}
          </div>
          <div className="mt-1.5 text-[10px] uppercase tracking-[0.3em] text-ivory/50">{label}</div>
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  const { event } = useOutletContext() || {}
  const [performers, setPerformers] = useState([])
  const [gallery, setGallery] = useState([])
  const [sponsors, setSponsors] = useState([])
  const [merch, setMerch] = useState([])
  const [loading, setLoading] = useState(true)

  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 600], [0, 180])
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0])
  const heroScale = useTransform(scrollY, [0, 600], [1, 1.08])

  useEffect(() => {
    Promise.all([
      api.get('/content/public/performers').catch(() => ({ data: { data: [] } })),
      api.get('/content/public/gallery').catch(() => ({ data: { data: [] } })),
      api.get('/content/public/sponsors').catch(() => ({ data: { data: [] } })),
      api.get('/content/public/merchandise').catch(() => ({ data: { data: [] } })),
    ]).then(([p, g, s, m]) => {
      setPerformers(p.data.data || [])
      setGallery((g.data.data || []).slice(0, 6))
      setSponsors((s.data.data || []).slice(0, 6))
      setMerch((m.data.data || []).slice(0, 4))
    }).finally(() => setLoading(false))
  }, [])

  const heroMedia = event?.heroVideo || event?.heroImage
  const featured = performers.filter((p) => p.isFeatured !== false).slice(0, 4)

  return (
    <div>
      {/* ===== Cinematic Hero ===== */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
          {heroMedia ? (
            event?.heroVideo ? (
              <video src={event.heroVideo} autoPlay muted loop playsInline className="h-full w-full object-cover" />
            ) : (
              <img src={event.heroImage} alt="" className="h-full w-full object-cover" />
            )
          ) : (
            <img src="/images/hero-fallback.svg" alt="" className="h-full w-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-midnight/70 via-midnight/30 to-midnight" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(196,154,85,0.16),transparent_60%)]" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 px-6 pb-24 pt-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="mb-8 flex items-center justify-center gap-4 text-gold"
          >
            <span className="gold-rule w-16" />
            <Sparkles size={15} />
            <span className="text-[11px] font-medium uppercase tracking-[0.45em]">An SLIIT University Event</span>
            <Sparkles size={15} />
            <span className="gold-rule w-16" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-7xl font-medium leading-[0.95] text-ivory md:text-9xl"
          >
            {event?.titleSi || event?.title || 'ලන්තෑරුම'}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }}
            className="mt-4 font-display text-2xl font-light tracking-[0.5em] text-gold md:text-4xl"
          >
            2027
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.0 }}
            className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-ivory/65 md:text-lg"
          >
            {event?.tagline || '[Placeholder] Where lanterns glow and traditions come alive — a night of music, art and community.'}
          </motion.p>

          {event?.date && (
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.15 }}
              className="mt-12"
            >
              <Countdown target={event.date} />
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.3 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/performances" className="group flex items-center gap-2 rounded-full bg-gold px-9 py-4 text-sm font-semibold uppercase tracking-widest text-midnight shadow-[0_0_40px_rgba(196,154,85,0.3)] transition hover:bg-gold-light hover:shadow-[0_0_60px_rgba(196,154,85,0.5)]">
              Explore Performances <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/gallery" className="rounded-full border border-ivory/25 px-9 py-4 text-sm font-semibold uppercase tracking-widest text-ivory backdrop-blur transition hover:border-gold hover:text-gold">
              View Gallery
            </Link>
          </motion.div>

          {(event?.venue || event?.date) && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.6 }}
              className="mt-14 flex flex-wrap items-center justify-center gap-8 text-sm text-ivory/60"
            >
              {event.date && (
                <span className="flex items-center gap-2"><CalendarDays size={15} className="text-gold" /> {new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              )}
              {event.venue && (
                <span className="flex items-center gap-2"><MapPin size={15} className="text-gold" /> {event.venue}</span>
              )}
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} className="flex flex-col items-center gap-2 text-gold/70">
            <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
            <ArrowDown size={15} />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== Marquee ===== */}
      <div className="overflow-hidden border-y border-gold/15 bg-charcoal/40 py-5">
        <motion.div
          className="flex w-max items-center gap-12 whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={i} className="flex items-center gap-12">
              <span className={`font-display text-2xl ${i % 2 ? 'italic text-gold/70' : 'text-ivory/70'}`}>{word}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-gold/50" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* ===== Intro ===== */}
      <section className="mx-auto max-w-4xl px-6 py-28 text-center">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold">The Story</p>
          <h2 className="font-display text-4xl font-medium leading-snug text-ivory md:text-5xl">
            {event?.description || '[Placeholder] Every lantern carries a story. ලන්තෑරුම gathers artists, performers and communities for a night where the island\'s traditions burn bright once more.'}
          </h2>
        </Reveal>
        {event?.highlights?.length > 0 && (
          <Reveal delay={0.15} className="mt-12 flex flex-wrap justify-center gap-3">
            {event.highlights.map((h, i) => (
              <span key={i} className="rounded-full border border-gold/25 bg-gold/5 px-5 py-2 text-sm text-ivory/70">{h}</span>
            ))}
          </Reveal>
        )}
      </section>

      {/* ===== The Experience ===== */}
      <section className="relative overflow-hidden border-y border-white/5 bg-charcoal/20 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <img src="/images/lantern.svg" alt="Lantern artwork" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-xl border border-gold/25 bg-midnight/90 px-6 py-4 backdrop-blur sm:block">
              <p className="font-display text-3xl text-gold">2027</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-ivory/50">The Year of Light</p>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold">The Experience</p>
              <h2 className="font-display text-4xl font-medium leading-tight text-ivory md:text-5xl">
                An evening written in<br /><span className="italic text-gold">gold &amp; flame</span>
              </h2>
              <p className="mt-6 leading-relaxed text-ivory/60">
                [Placeholder] Stages, food streets, craft bazaars and a thousand lanterns — the full programme for 2027 will be unveiled here as the organizing committee confirms it.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10 grid gap-6 sm:grid-cols-2">
              {[
                ['Music & Dance', 'Traditional and contemporary performances across multiple stages.'],
                ['Food & Craft', 'A feast of Sri Lankan flavours and handmade treasures.'],
                ['Community', 'Workshops, exhibitions and activities for all ages.'],
                ['The Lantern Walk', 'The iconic illuminated procession that gives the event its name.'],
              ].map(([title, desc]) => (
                <div key={title} className="border-l-2 border-gold/30 pl-5">
                  <h4 className="font-display text-xl text-ivory">{title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ivory/50">{desc}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Featured Performers ===== */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="The Stage" title="Featured Performers" subtitle="Artists and troupes lighting up the stages of ලන්තෑරුම 2027." />
          {loading ? <Spinner /> : performers.length === 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="aspect-[3/4] overflow-hidden rounded-lg">
                    <Media src="" alt="" art="/images/portrait-placeholder.svg" className="h-full w-full object-cover" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-ivory/60">[Performer TBA]</h3>
                  <p className="text-sm text-ivory/35">Announced soon</p>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p, i) => (
                <Reveal key={p._id} delay={i * 0.1}>
                  <Link to="/performances" className="group block">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-charcoal">
                      <Media src={p.image} art="/images/portrait-placeholder.svg" alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent" />
                      <span className="absolute left-3 top-3 rounded-full bg-midnight/70 px-3 py-1 text-[10px] uppercase tracking-widest text-gold backdrop-blur">{p.category}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl text-ivory transition group-hover:text-gold">{p.nameSi || p.name}</h3>
                    {p.nameSi && <p className="text-sm text-ivory/50">{p.name}</p>}
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
          {performers.length > 0 && (
            <Reveal className="mt-12 text-center">
              <Link to="/performances" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-gold hover:text-gold-light">
                All performers <ArrowRight size={15} />
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      {/* ===== Gallery Preview ===== */}
      <section className="border-y border-white/5 bg-charcoal/20 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Memories" title="From the Gallery" />
          {loading ? <Spinner /> : gallery.length === 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Reveal key={i} delay={i * 0.05} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
                  <div className={`overflow-hidden rounded-lg ${i === 0 ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-square'}`}>
                    <Media src="" alt="" art="/images/gallery-placeholder.svg" className="h-full w-full object-cover" />
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {gallery.map((g, i) => (
                <Reveal key={g._id} delay={i * 0.08} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
                  <Link to="/gallery" className="group relative block aspect-square overflow-hidden rounded-lg md:aspect-auto md:h-full">
                    <Media src={g.thumbnail || g.url} art="/images/gallery-placeholder.svg" alt={g.title} type={g.mediaType} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-midnight/0 transition group-hover:bg-midnight/30" />
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
          <Reveal className="mt-12 text-center">
            <Link to="/gallery" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-gold hover:text-gold-light">
              Full gallery <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== Sponsors ===== */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Backed by" title="Our Sponsors" />
          {loading ? <Spinner /> : sponsors.length === 0 ? (
            <p className="py-10 text-center text-sm text-ivory/40">Sponsor announcements coming soon.</p>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-10">
              {sponsors.map((s) => (
                <img key={s._id} src={s.logo} alt={s.name} className="h-14 w-auto object-contain opacity-70 transition hover:opacity-100" />
              ))}
            </div>
          )}
          <Reveal className="mt-10 text-center">
            <Link to="/sponsors" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-gold hover:text-gold-light">
              <Ticket size={14} /> Become a sponsor
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== Merchandise ===== */}
      <section className="border-t border-white/5 bg-charcoal/20 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Take a piece home" title="Merchandise" subtitle="Official ලන්තෑරුම 2027 merchandise — details and ordering information on the merchandise page." />
          {loading ? <Spinner /> : merch.length === 0 ? (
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
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {merch.map((m, i) => (
                <Reveal key={m._id} delay={i * 0.08}>
                  <Link to="/merchandise" className="group block">
                    <div className="aspect-[4/5] overflow-hidden rounded-lg bg-charcoal">
                      <Media src={m.image} art="/images/gallery-placeholder.svg" alt={m.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    </div>
                    <h3 className="mt-4 font-display text-xl text-ivory group-hover:text-gold">{m.nameSi || m.name}</h3>
                    <p className="mt-1 text-sm text-gold">LKR {m.price?.toLocaleString()}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#2a2138_0%,_#10111A_75%)]" />
        <Reveal className="relative mx-auto max-w-3xl px-6 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold">Don't miss it</p>
          <h2 className="font-display text-4xl font-medium leading-tight text-ivory md:text-6xl">
            The lanterns are waiting.<br />Will you be there?
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/about" className="rounded-full bg-gold px-9 py-4 text-sm font-semibold uppercase tracking-widest text-midnight transition hover:bg-gold-light">
              Learn More
            </Link>
            <Link to="/gallery" className="rounded-full border border-ivory/25 px-9 py-4 text-sm font-semibold uppercase tracking-widest text-ivory transition hover:border-gold hover:text-gold">
              See the Gallery
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
