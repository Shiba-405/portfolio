import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTop({ dark }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-50 rounded-full border p-3 shadow-lg transition hover:scale-105 ${
        dark
          ? 'border-cyan-500/40 bg-slate-900/90 text-cyan-400 shadow-cyan-500/10 hover:bg-slate-800'
          : 'border-cyan-500/50 bg-white/90 text-cyan-600 shadow-slate-300/50 hover:bg-slate-50'
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  )
}
