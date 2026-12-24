import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Mic2, Images, Handshake, ShoppingBag, Megaphone, Users } from 'lucide-react'
import api from '../../services/api.js'
import Spinner from '../../components/common/Spinner.jsx'

const cards = [
  { key: 'performers', label: 'Performers', icon: Mic2, to: '/admin/performers' },
  { key: 'gallery', label: 'Gallery Items', icon: Images, to: '/admin/gallery' },
  { key: 'sponsors', label: 'Sponsors', icon: Handshake, to: '/admin/sponsors' },
  { key: 'merch', label: 'Merchandise', icon: ShoppingBag, to: '/admin/merchandise' },
  { key: 'announcements', label: 'Announcements', icon: Megaphone, to: '/admin/announcements' },
  { key: 'admins', label: 'Admin Users', icon: Users, to: '/admin/admins' },
]

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/content/stats').then((r) => setStats(r.data.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h1 className="font-display text-4xl text-ivory">Dashboard</h1>
      <p className="mt-2 text-sm text-ivory/50">Overview of the ලන්තෑරුම 2027 website content.</p>

      {loading ? <Spinner /> : (
        <>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {cards.map(({ key, label, icon: Icon, to }) => (
              <Link key={key} to={to} className="group rounded-xl border border-white/10 bg-charcoal/40 p-6 transition hover:border-gold/40">
                <div className="flex items-center justify-between">
                  <Icon size={24} className="text-gold" strokeWidth={1.5} />
                  <span className="font-display text-4xl text-ivory/90">{stats?.[key] ?? 0}</span>
                </div>
                <p className="mt-4 text-sm uppercase tracking-widest text-ivory/50 group-hover:text-gold">{label}</p>
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-gold/20 bg-gold/5 p-6">
            <h3 className="font-display text-xl text-ivory">Quick actions</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link to="/admin/event" className="rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-midnight hover:bg-gold-light">Edit Event Info</Link>
              <Link to="/admin/announcements" className="rounded-lg border border-gold/40 px-5 py-2.5 text-sm text-gold hover:bg-gold/10">New Announcement</Link>
              <Link to="/" target="_blank" className="rounded-lg border border-white/15 px-5 py-2.5 text-sm text-ivory/70 hover:border-white/30">View Public Site ↗</Link>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
