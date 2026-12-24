import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import api from '../../services/api.js'
import Spinner from '../../components/common/Spinner.jsx'

const ROLES = ['super_admin', 'content_manager', 'sponsor_manager', 'merchandise_manager']
const input = 'w-full rounded-lg border border-white/10 bg-midnight px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none'

export default function AdminsPage() {
  const [admins, setAdmins] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'content_manager' })
  const [error, setError] = useState('')

  const load = () => api.get('/auth/admins').then((r) => setAdmins(r.data.data)).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  const openCreate = () => { setForm({ name: '', email: '', password: '', role: 'content_manager' }); setEditing({}); setError('') }
  const openEdit = (a) => { setForm({ name: a.name, email: a.email, password: '', role: a.role }); setEditing(a); setError('') }

  const save = async () => {
    setError('')
    try {
      const payload = { name: form.name, email: form.email, role: form.role }
      if (form.password) payload.password = form.password
      if (editing._id) {
        await api.put(`/auth/admins/${editing._id}`, payload)
      } else {
        if (!form.password) { setError('Password is required for new admins'); return }
        await api.post('/auth/admins', payload)
      }
      setEditing(null)
      load()
    } catch (e) {
      setError(e.response?.data?.message || 'Save failed')
    }
  }

  const remove = async (id) => {
    if (!window.confirm('Delete this admin?')) return
    try {
      await api.delete(`/auth/admins/${id}`)
      load()
    } catch (e) {
      window.alert(e.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-4xl text-ivory">Admin Users</h1>
          <p className="mt-2 text-sm text-ivory/50">Manage dashboard accounts and roles.</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-midnight hover:bg-gold-light">
          <Plus size={16} /> Add Admin
        </button>
      </div>

      {loading ? <Spinner /> : (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-charcoal/60 text-xs uppercase tracking-widest text-gold/80">
              <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {admins.map((a) => (
                <tr key={a._id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3 text-ivory">{a.name}</td>
                  <td className="px-4 py-3 text-ivory/60">{a.email}</td>
                  <td className="px-4 py-3 capitalize text-ivory/60">{a.role.replace('_', ' ')}</td>
                  <td className="px-4 py-3">{a.isActive ? <span className="text-emerald-300">Active</span> : <span className="text-red-300">Inactive</span>}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(a)} className="rounded p-1.5 text-ivory/60 hover:bg-gold/10 hover:text-gold"><Pencil size={15} /></button>
                      <button onClick={() => remove(a._id)} className="rounded p-1.5 text-ivory/60 hover:bg-red-500/10 hover:text-red-400"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/80 p-4" onClick={() => setEditing(null)}>
          <div className="w-full max-w-md rounded-2xl border border-gold/20 bg-charcoal p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-2xl text-ivory">{editing._id ? 'Edit Admin' : 'New Admin'}</h3>
              <button onClick={() => setEditing(null)} className="text-ivory/50 hover:text-ivory"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <input className={input} placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className={input} placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <input className={input} placeholder={editing._id ? 'New password (leave blank to keep)' : 'Password (min 8 chars)'} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              <select className={input} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                {ROLES.map((r) => <option key={r} value={r}>{r.replace('_', ' ')}</option>)}
              </select>
              {error && <p className="rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300">{error}</p>}
              <button onClick={save} className="w-full rounded-lg bg-gold py-3 text-sm font-semibold text-midnight hover:bg-gold-light">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
