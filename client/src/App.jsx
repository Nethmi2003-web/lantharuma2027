import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import PublicLayout from './layouts/PublicLayout.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'

import Home from './pages/public/Home.jsx'
import About from './pages/public/About.jsx'
import Performances from './pages/public/Performances.jsx'
import Gallery from './pages/public/Gallery.jsx'
import Sponsors from './pages/public/Sponsors.jsx'
import Merchandise from './pages/public/Merchandise.jsx'
import NotFound from './pages/public/NotFound.jsx'

import AdminLogin from './pages/admin/AdminLogin.jsx'
import Dashboard from './pages/admin/Dashboard.jsx'
import EventPage from './pages/admin/EventPage.jsx'
import PerformersPage from './pages/admin/PerformersPage.jsx'
import GalleryPage from './pages/admin/GalleryPage.jsx'
import SponsorsPage from './pages/admin/SponsorsPage.jsx'
import MerchandisePage from './pages/admin/MerchandisePage.jsx'
import AnnouncementsPage from './pages/admin/AnnouncementsPage.jsx'
import AdminsPage from './pages/admin/AdminsPage.jsx'
import SettingsPage from './pages/admin/SettingsPage.jsx'
import Spinner from './components/common/Spinner.jsx'

function RequireAuth({ children }) {
  const { admin, loading } = useAuth()
  if (loading) return <div className="flex min-h-screen items-center justify-center bg-midnight"><Spinner /></div>
  if (!admin) return <Navigate to="/admin/login" replace />
  return children
}

function RequireRole({ roles, children }) {
  const { canAccess } = useAuth()
  if (!canAccess(...roles)) return <Navigate to="/admin/dashboard" replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/performances" element={<Performances />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/merchandise" element={<Merchandise />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <RequireAuth>
                <AdminLayout />
              </RequireAuth>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="event" element={<RequireRole roles={['super_admin', 'content_manager']}><EventPage /></RequireRole>} />
            <Route path="performers" element={<RequireRole roles={['super_admin', 'content_manager']}><PerformersPage /></RequireRole>} />
            <Route path="gallery" element={<RequireRole roles={['super_admin', 'content_manager']}><GalleryPage /></RequireRole>} />
            <Route path="announcements" element={<RequireRole roles={['super_admin', 'content_manager']}><AnnouncementsPage /></RequireRole>} />
            <Route path="sponsors" element={<RequireRole roles={['super_admin', 'sponsor_manager']}><SponsorsPage /></RequireRole>} />
            <Route path="merchandise" element={<RequireRole roles={['super_admin', 'merchandise_manager']}><MerchandisePage /></RequireRole>} />
            <Route path="admins" element={<RequireRole roles={['super_admin']}><AdminsPage /></RequireRole>} />
            <Route path="settings" element={<RequireRole roles={['super_admin']}><SettingsPage /></RequireRole>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
