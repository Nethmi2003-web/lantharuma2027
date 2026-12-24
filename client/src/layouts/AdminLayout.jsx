import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import {
  LayoutDashboard, CalendarDays, Mic2, Images, Handshake, ShoppingBag,
  Megaphone, Settings, Users, LogOut, ExternalLink,
} from 'lucide-react'

const nav = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: null },
  { to: '/admin/event', label: 'Event Info', icon: CalendarDays, roles: ['super_admin', 'content_manager'] },
  { to: '/admin/performers', label: 'Performers', icon: Mic2, roles: ['super_admin', 'content_manager'] },
  { to: '/admin/gallery', label: 'Gallery', icon: Images, roles: ['super_admin', 'content_manager'] },
  { to: '/admin/announcements', label: 'Announcements', icon: Megaphone, roles: ['super_admin', 'content_manager'] },
  { to: '/admin/sponsors', label: 'Sponsors', icon: Handshake, roles: ['super_admin', 'sponsor_manager'] },
  { to: '/admin/merchandise', label: 'Merchandise', icon: ShoppingBag, roles: ['super_admin', 'merchandise_manager'] },
  { to: '/admin/admins', label: 'Admin Users', icon: Users, roles: ['super_admin'] },
  { to: '/admin/settings', label: 'Settings', icon: Settings, roles: ['super_admin'] },
]

export default function AdminLayout() {
  const { admin, logout, canAccess } = useAuth()
  const navigate = useNavigate()
  const visible = nav.filter((n) => !n.roles || canAccess(...n.roles))

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="flex min-h-screen bg-midnight">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/10 bg-charcoal/60 backdrop-blur">
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
          <img src="/logo/logo.svg" alt="logo" className="h-9 w-9 rounded-full object-contain" onError={(e) => (e.target.style.display = 'none')} />
          <div>
            <p className="font-display text-lg leading-tight text-ivory">ලන්තෑරුම</p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Admin · 2027</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {visible.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `mb-1 flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition ${
                  isActive ? 'bg-gold/15 text-gold' : 'text-ivory/60 hover:bg-white/5 hover:text-ivory'
                }`
              }
            >
              <Icon size={17} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="mb-3 px-2">
            <p className="truncate text-sm text-ivory">{admin?.name}</p>
            <p className="text-xs capitalize text-gold/70">{admin?.role?.replace('_', ' ')}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handleLogout} className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 py-2 text-xs text-ivory/60 hover:border-red-400/40 hover:text-red-300">
              <LogOut size={14} /> Logout
            </button>
            <a href="/" target="_blank" className="flex items-center justify-center rounded-lg border border-white/10 px-3 text-ivory/60 hover:text-gold" title="View site">
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </aside>

      <main className="ml-64 flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}
