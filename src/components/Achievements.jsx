import { TrendingDown, Award, Layers, ShieldCheck } from 'lucide-react'
import { ACHIEVEMENTS } from '../data/portfolioData'

const ICONS = [Award, Layers, TrendingDown, ShieldCheck]

export default function Achievements({ dark }) {
  return (
    <section aria-label="Key achievements" className="pb-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ACHIEVEMENTS.map((item, idx) => {
          const Icon = ICONS[idx % ICONS.length]
          return (
            <div
              key={item.label}
              className={`group rounded-2xl border p-6 transition ${
                dark
                  ? 'border-slate-800 bg-slate-900/50 hover:border-cyan-500/40 hover:bg-slate-900'
                  : 'border-slate-200 bg-white hover:border-cyan-500/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="text-3xl font-extrabold tracking-tight text-cyan-400">{item.metric}</div>
                <div
                  className={`rounded-lg p-2 ${
                    dark ? 'bg-slate-800/80 text-cyan-400' : 'bg-cyan-50 text-cyan-600'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-3 text-sm font-semibold">{item.label}</div>
              <p className={`mt-1.5 text-xs leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                {item.detail}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
