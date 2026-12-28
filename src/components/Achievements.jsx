import { ACHIEVEMENTS } from '../data/portfolioData'

export default function Achievements({ dark }) {
  return (
    <section aria-label="Key achievements" className="pb-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ACHIEVEMENTS.map((item) => (
          <div
            key={item.label}
            className={`rounded-2xl border p-6 transition ${
              dark
                ? 'border-slate-800 bg-slate-900/50 hover:border-cyan-500/40'
                : 'border-slate-200 bg-white hover:border-cyan-500/50'
            }`}
          >
            <div className="text-3xl font-extrabold text-cyan-400">{item.metric}</div>
            <div className="mt-1 text-sm font-semibold">{item.label}</div>
            <p className={`mt-2 text-xs leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
