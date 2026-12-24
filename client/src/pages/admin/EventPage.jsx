import { useEffect, useState } from 'react'
import api from '../../services/api.js'
import Spinner from '../../components/common/Spinner.jsx'

const input = 'w-full rounded-lg border border-white/10 bg-midnight px-4 py-2.5 text-sm text-ivory placeholder-ivory/30 focus:border-gold focus:outline-none'
const label = 'mb-1.5 block text-xs uppercase tracking-widest text-ivory/50'

export default function EventPage() {
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const setSocial = (k, v) => setForm((f) => ({ ...f, socialLinks: { ...f.socialLinks, [k]: v } }))

  useEffect(() => {
    api.get('/content/event').then((r) => setForm(r.data.data || {})).catch(() => setForm({}))
  }, [])

  const save = async () => {
    setSaving(true)
    setMsg('')
    try {
      await api.put('/content/event', form)
      setMsg('Saved successfully.')
    } catch (e) {
      setMsg(e.response?.data?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  if (!form) return <Spinner />

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-4xl text-ivory">Event Information</h1>
      <p className="mt-2 text-sm text-ivory/50">This content appears across the public website. Only enter confirmed official details.</p>

      <div className="mt-8 space-y-8 rounded-xl border border-white/10 bg-charcoal/30 p-6">
        <section>
          <h3 className="mb-4 font-display text-xl text-gold">Titles & Story</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className={label}>Title</label><input className={input} value={form.title || ''} onChange={(e) => set('title', e.target.value)} /></div>
            <div><label className={label}>Title (Sinhala)</label><input className={input} value={form.titleSi || ''} onChange={(e) => set('titleSi', e.target.value)} /></div>
          </div>
          <div className="mt-5"><label className={label}>Tagline</label><input className={input} value={form.tagline || ''} onChange={(e) => set('tagline', e.target.value)} /></div>
          <div className="mt-5"><label className={label}>Description</label><textarea rows={4} className={input} value={form.description || ''} onChange={(e) => set('description', e.target.value)} /></div>
          <div className="mt-5"><label className={label}>Description (Sinhala)</label><textarea rows={3} className={input} value={form.descriptionSi || ''} onChange={(e) => set('descriptionSi', e.target.value)} /></div>
        </section>

        <section>
          <h3 className="mb-4 font-display text-xl text-gold">Schedule & Venue</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className={label}>Date</label><input type="date" className={input} value={form.date ? new Date(form.date).toISOString().slice(0, 10) : ''} onChange={(e) => set('date', e.target.value ? new Date(e.target.value).toISOString() : null)} /></div>
            <div><label className={label}>End Date</label><input type="date" className={input} value={form.endDate ? new Date(form.endDate).toISOString().slice(0, 10) : ''} onChange={(e) => set('endDate', e.target.value ? new Date(e.target.value).toISOString() : null)} /></div>
            <div><label className={label}>Venue</label><input className={input} value={form.venue || ''} onChange={(e) => set('venue', e.target.value)} /></div>
            <div><label className={label}>Venue (Sinhala)</label><input className={input} value={form.venueSi || ''} onChange={(e) => set('venueSi', e.target.value)} /></div>
          </div>
        </section>

        <section>
          <h3 className="mb-4 font-display text-xl text-gold">Media</h3>
          <div className="grid gap-5">
            <div><label className={label}>Hero Image URL / base64</label><input className={input} value={form.heroImage || ''} onChange={(e) => set('heroImage', e.target.value)} /></div>
            {form.heroImage?.startsWith('http') && <img src={form.heroImage} alt="hero preview" className="h-40 w-full rounded-lg object-cover" />}
            <div><label className={label}>Hero Video URL / base64</label><input className={input} value={form.heroVideo || ''} onChange={(e) => set('heroVideo', e.target.value)} placeholder="Takes priority over hero image on homepage" /></div>
          </div>
        </section>

        <section>
          <h3 className="mb-4 font-display text-xl text-gold">Highlights</h3>
          <label className={label}>One per line</label>
          <textarea rows={4} className={input} value={(form.highlights || []).join('\n')} onChange={(e) => set('highlights', e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))} />
        </section>

        <section>
          <h3 className="mb-4 font-display text-xl text-gold">Contact & Social</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className={label}>Contact Email</label><input className={input} value={form.contactEmail || ''} onChange={(e) => set('contactEmail', e.target.value)} /></div>
            <div><label className={label}>Contact Phone</label><input className={input} value={form.contactPhone || ''} onChange={(e) => set('contactPhone', e.target.value)} /></div>
            {['facebook', 'instagram', 'youtube', 'tiktok'].map((k) => (
              <div key={k}><label className={label}>{k[0].toUpperCase() + k.slice(1)} URL</label><input className={input} value={form.socialLinks?.[k] || ''} onChange={(e) => setSocial(k, e.target.value)} /></div>
            ))}
          </div>
        </section>

        <section>
          <label className="flex items-center gap-3 text-sm text-ivory/70">
            <input type="checkbox" checked={!!form.isPublished} onChange={(e) => set('isPublished', e.target.checked)} className="h-4 w-4 accent-[#C49A55]" />
            Published
          </label>
        </section>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button onClick={save} disabled={saving} className="rounded-lg bg-gold px-8 py-3 text-sm font-semibold text-midnight hover:bg-gold-light disabled:opacity-50">
          {saving ? 'Saving…' : 'Save Event Info'}
        </button>
        {msg && <p className={`text-sm ${msg.includes('fail') ? 'text-red-300' : 'text-emerald-300'}`}>{msg}</p>}
      </div>
    </div>
  )
}
