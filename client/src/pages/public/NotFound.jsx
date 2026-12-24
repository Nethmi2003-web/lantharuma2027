import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-8xl text-gold/30">404</p>
      <h1 className="mt-4 font-display text-3xl text-ivory">This path has gone dark</h1>
      <p className="mt-3 text-ivory/50">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/50 px-7 py-3 text-sm uppercase tracking-widest text-gold hover:bg-gold hover:text-midnight">
        <ArrowLeft size={15} /> Back to Home
      </Link>
    </div>
  )
}
