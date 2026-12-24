import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react'
import Spinner from '../common/Spinner.jsx'
import api from '../../services/api.js'

// Reusable admin CRUD table + modal form.
// fields: [{ key, label, type: 'text'|'textarea'|'number'|'select'|'checkbox'|'date'|'image'|'array', options?, required? }]
export default function CrudManager({
  title,
  endpoint,
  fields,
  columns,
  canCreate = true,
  canEdit = true,
  canDelete = true,
  transformPayload,
  afterSave,
}) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null) // null | {} | item
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const res = await api.get(`/${endpoint}`, { params: { limit: 200, search } })
      setItems(res.data.data || [])
    } catch {
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [search]) // eslint-disable-line

  const openCreate = () => {
    const initial = {}
    fields.forEach((f) => {
      initial[f.key] = f.type === 'checkbox' ? !!f.defaultValue : f.defaultValue ?? (f.type === 'array' ? [] : '')
    })
    setForm(initial)
    setEditing({})
    setError('')
  }

  const openEdit = (item) => {
    const initial = {}
    fields.forEach((f) => {
      initial[f.key] = item[f.key] ?? (f.type === 'checkbox' ? false : f.type === 'array' ? [] : '')
    })
    setForm(initial)
    setEditing(item)
    setError('')
  }

  const save = async () => {
    setSaving(true)
    setError('')
    try {
      const payload = transformPayload ? transformPayload(form) : { ...form }
      const isEdit = editing._id
      const res = await api[isEdit ? 'put' : 'post'](`/${endpoint}${isEdit ? `/${editing._id}` : ''}`, payload)
      if (res.data?.success === false) throw new Error(res.data.message)
      setEditing(null)
      if (afterSave) afterSave()
      load()
    } catch (e) {
      setError(e.response?.data?.message || e.message)
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id) => {
    if (!window.confirm('Delete this item?')) return
    try {
      await api.delete(`/${endpoint}/${id}`)
      load()
    } catch (e) {
      window.alert(e.response?.data?.message || 'Delete failed')
    }
  }

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const renderField = (f) => {
    const v = form[f.key]
    const base = 'w-full rounded-lg border border-white/10 bg-midnight px-4 py-2.5 text-sm text-ivory placeholder-ivory/30 focus:border-gold focus:outline-none'
    switch (f.type) {
      case 'textarea':
        return <textarea rows={4} className={base} value={v || ''} onChange={(e) => set(f.key, e.target.value)} placeholder={f.placeholder} />
      case 'number':
        return <input type="number" className={base} value={v ?? ''} onChange={(e) => set(f.key, e.target.value === '' ? '' : Number(e.target.value))} />
      case 'date':
        return <input type="date" className={base} value={v ? new Date(v).toISOString().slice(0, 10) : ''} onChange={(e) => set(f.key, e.target.value)} />
      case 'checkbox':
        return (
          <label className="flex items-center gap-3 text-sm text-ivory/70">
            <input type="checkbox" checked={!!v} onChange={(e) => set(f.key, e.target.checked)} className="h-4 w-4 accent-[#C49A55]" />
            {f.label}
          </label>
        )
      case 'select':
        return (
          <select className={base} value={v || ''} onChange={(e) => set(f.key, e.target.value)}>
            <option value="">Select…</option>
            {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        )
      case 'image':
        return (
          <div>
            <input className={base} value={typeof v === 'string' ? v : ''} onChange={(e) => set(f.key, e.target.value)} placeholder="Image URL or paste base64 data URL" />
            {typeof v === 'string' && v.startsWith('http') && (
              <img src={v} alt="preview" className="mt-2 h-24 rounded-lg border border-white/10 object-cover" />
            )}
            <p className="mt-1 text-xs text-ivory/35">Tip: paste an image URL, or use the upload helper below for Cloudinary.</p>
          </div>
        )
      case 'array':
        return (
          <textarea
            rows={3}
            className={base}
            value={Array.isArray(v) ? v.join('\n') : v}
            onChange={(e) => set(f.key, e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))}
            placeholder="One item per line"
          />
        )
      default:
        return <input type="text" className={base} value={v || ''} onChange={(e) => set(f.key, e.target.value)} placeholder={f.placeholder} />
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-3xl text-ivory">{title}</h2>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ivory/35" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search…"
              className="w-52 rounded-lg border border-white/10 bg-midnight py-2 pl-9 pr-3 text-sm text-ivory focus:border-gold focus:outline-none"
            />
          </div>
          {canCreate && (
            <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-midnight hover:bg-gold-light">
              <Plus size={16} /> Add New
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-charcoal/60 text-xs uppercase tracking-widest text-gold/80">
            <tr>
              {columns.map((c) => <th key={c.key} className="px-4 py-3">{c.label}</th>)}
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {loading ? (
              <tr><td colSpan={columns.length + 1}><Spinner /></td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={columns.length + 1} className="px-4 py-12 text-center text-ivory/40">No items yet.</td></tr>
            ) : items.map((item) => (
              <tr key={item._id} className="hover:bg-white/[0.02]">
                {columns.map((c) => (
                  <td key={c.key} className="max-w-[220px] truncate px-4 py-3 text-ivory/75">{c.render ? c.render(item) : item[c.key] ?? '—'}</td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    {canEdit && (
                      <button onClick={() => openEdit(item)} className="rounded p-1.5 text-ivory/60 hover:bg-gold/10 hover:text-gold" title="Edit"><Pencil size={15} /></button>
                    )}
                    {canDelete && (
                      <button onClick={() => remove(item._id)} className="rounded p-1.5 text-ivory/60 hover:bg-red-500/10 hover:text-red-400" title="Delete"><Trash2 size={15} /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/80 p-4 backdrop-blur-sm" onClick={() => setEditing(null)}>
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gold/20 bg-charcoal p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-2xl text-ivory">{editing._id ? 'Edit' : 'Create'} {title.replace(/s$/, '')}</h3>
              <button onClick={() => setEditing(null)} className="text-ivory/50 hover:text-ivory"><X size={20} /></button>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.key} className={f.type === 'textarea' || f.type === 'array' || f.type === 'image' ? 'sm:col-span-2' : ''}>
                  {f.type !== 'checkbox' && <label className="mb-1.5 block text-xs uppercase tracking-widest text-ivory/50">{f.label}</label>}
                  {renderField(f)}
                </div>
              ))}
            </div>
            {error && <p className="mt-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300">{error}</p>}
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setEditing(null)} className="rounded-lg border border-white/15 px-5 py-2.5 text-sm text-ivory/70 hover:border-white/30">Cancel</button>
              <button onClick={save} disabled={saving} className="rounded-lg bg-gold px-6 py-2.5 text-sm font-semibold text-midnight hover:bg-gold-light disabled:opacity-50">
                {saving ? 'Saving…' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
