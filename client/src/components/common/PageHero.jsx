import { motion } from 'framer-motion'

// Consistent cinematic header for inner public pages.
export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden pb-20 pt-44 md:pt-52">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#2a2138_0%,_#10111A_65%)]" />
      <div className="absolute inset-0 bg-[url('/images/hero-fallback.svg')] bg-cover bg-center opacity-[0.12]" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="mb-4 text-xs uppercase tracking-[0.4em] text-gold"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl font-medium text-ivory md:text-7xl"
        >
          {title}
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.35 }} className="gold-rule mx-auto mt-7" />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45 }}
            className="mx-auto mt-6 max-w-2xl text-ivory/60"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
