import { useState } from 'react'
import api from '../../services/api.js'

const input = 'w-full rounded-lg border border-white/10 bg-midnight px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none'

export default function SettingsPage() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirm: '' })
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setMsg(''); setError('')
    if (form.newPassword !== form.confirm) { setError('New passwords do not match'); return }
    if (form.newPassword.length < 8) { setError('New password must be at least 8 characters'); return }
    setLoading(true)
    try {
      await api.put('/auth/password', { currentPassword: form.currentPassword, newPassword: form.newPassword })
      setMsg('Password updated successfully.')
      setForm({ currentPassword: '', newPassword: '', confirm: '' })
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-4xl text-ivory">Settings</h1>
      <p className="mt-2 text-sm text-ivory/50">Account and site configuration.</p>

      <form onSubmit={submit} className="mt-8 space-y-5 rounded-xl border border-white/10 bg-charcoal/30 p-6">
        <h3 className="font-display text-xl text-gold">Change Password</h3>
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-widest text-ivory/50">Current Password</label>
          <input type="password" required className={input} value={form.currentPassword} onChange={(e) => setForm({ ...form, currentPassword: e.target.value })} />
        </div>
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-widest text-ivory/50">New Password</label>
          <input type="password" required minLength={8} className={input} value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} />
        </div>
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-widest text-ivory/50">Confirm New Password</label>
          <input type="password" required className={input} value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
        </div>
        {error && <p className="rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300">{error}</p>}
        {msg && <p className="rounded-lg bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">{msg}</p>}
        <button type="submit" disabled={loading} className="rounded-lg bg-gold px-6 py-2.5 text-sm font-semibold text-midnight hover:bg-gold-light disabled:opacity-50">
          {loading ? 'Updating…' : 'Update Password'}
        </button>
      </form>

      <div className="mt-8 rounded-xl border border-white/10 bg-charcoal/30 p-6">
        <h3 className="font-display text-xl text-gold">Environment</h3>
        <p className="mt-3 text-sm leading-relaxed text-ivory/50">
          API base: <code className="text-gold/80">/api</code> · Server: Node.js + Express + MongoDB · Media: Cloudinary.
          Configure credentials in <code className="text-gold/80">server/.env</code>. See README for setup.
        </p>
      </div>
    </div>
  )
}
