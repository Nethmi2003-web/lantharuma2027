import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { Lock, Mail } from 'lucide-react'

export default function AdminLogin() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(form.email, form.password)
      navigate('/admin/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-midnight px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <img src="/logo/logo.svg" alt="logo" className="mx-auto mb-4 h-16 w-16 rounded-full object-contain" onError={(e) => (e.target.style.display = 'none')} />
          <h1 className="font-display text-4xl text-ivory">ලන්තෑරුම 2027</h1>
          <p className="mt-2 text-xs uppercase tracking-[0.35em] text-gold">Admin Portal</p>
        </div>
        <form onSubmit={submit} className="rounded-2xl border border-gold/20 bg-charcoal/50 p-8 backdrop-blur">
          <label className="mb-1.5 block text-xs uppercase tracking-widest text-ivory/50">Email</label>
          <div className="relative mb-5">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/30" />
            <input
              type="email" required value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-midnight py-3 pl-11 pr-4 text-ivory focus:border-gold focus:outline-none"
              placeholder="admin@example.com"
            />
          </div>
          <label className="mb-1.5 block text-xs uppercase tracking-widest text-ivory/50">Password</label>
          <div className="relative mb-6">
            <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/30" />
            <input
              type="password" required value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-midnight py-3 pl-11 pr-4 text-ivory focus:border-gold focus:outline-none"
              placeholder="••••••••"
            />
          </div>
          {error && <p className="mb-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300">{error}</p>}
          <button
            type="submit" disabled={loading}
            className="w-full rounded-lg bg-gold py-3.5 text-sm font-semibold uppercase tracking-widest text-midnight transition hover:bg-gold-light disabled:opacity-50"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
          <p className="mt-5 text-center text-xs text-ivory/35">
            Default seed login: admin@lantharuma.local / ChangeMe123!
          </p>
        </form>
      </div>
    </div>
  )
}
