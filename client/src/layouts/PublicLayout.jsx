import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import FloatingLanterns from '../components/common/FloatingLanterns.jsx'
import api from '../services/api.js'
import { Megaphone, X } from 'lucide-react'

export default function PublicLayout() {
  const location = useLocation()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 })
  const [event, setEvent] = useState(null)
  const [announcement, setAnnouncement] = useState(null)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    api.get('/content/public/event').then((r) => setEvent(r.data.data)).catch(() => {})
    api.get('/content/public/announcements').then((r) => {
      const active = r.data.data?.filter((a) => a.type !== 'info' || true) || []
      if (active.length) setAnnouncement(active[0])
    }).catch(() => {})
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="relative isolate flex min-h-screen flex-col bg-midnight">
      <FloatingLanterns />
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold-dark via-gold to-gold-light" />
      <Navbar />
      {announcement && !dismissed && (
        <div className="fixed left-0 right-0 top-[72px] z-40 flex items-center justify-center gap-3 bg-gold px-4 py-2.5 text-center text-xs font-medium text-midnight sm:text-sm">
          <Megaphone size={15} className="shrink-0" />
          <span className="truncate">{announcement.title}: {announcement.message}</span>
          <button onClick={() => setDismissed(true)} aria-label="Dismiss" className="ml-2 shrink-0">
            <X size={15} />
          </button>
        </div>
      )}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative z-10 flex-1"
        >
          <Outlet context={{ event }} />
        </motion.main>
      </AnimatePresence>
      <div className="relative z-10">
        <Footer event={event} />
      </div>
    </div>
  )
}
