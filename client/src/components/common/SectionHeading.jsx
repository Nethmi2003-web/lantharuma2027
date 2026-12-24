import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  return (
    <Reveal className={`mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.35em] text-gold">{eyebrow}</p>
      )}
      <h2 className="font-display text-4xl font-medium text-ivory md:text-5xl">{title}</h2>
      <div className={`gold-rule mt-6 ${align === 'center' ? 'mx-auto' : ''}`} />
      {subtitle && <p className="mt-5 max-w-2xl text-ivory/60">{subtitle}</p>}
    </Reveal>
  )
}
