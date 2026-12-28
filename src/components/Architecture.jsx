import { useState } from 'react'
import { ArrowRight, Layers } from 'lucide-react'
import { ARCHITECTURES } from '../data/portfolioData'

export default function Architecture({ dark }) {
  const [activeId, setActiveId] = useState(ARCHITECTURES[0].id)
  const current = ARCHITECTURES.find((a) => a.id === activeId) || ARCHITECTURES[0]

  return (
    <section id="architecture" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <div className="flex items-center gap-2.5">
        <Layers className="h-6 w-6 text-cyan-400" />
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Automation Architecture</h2>
      </div>
      <p className={`mt-2 max-w-3xl text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
        Interactive blueprint of how my frameworks separate test scripts, page objects, utilities, test data, execution, reporting, and CI/CD.
      </p>

      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Automation framework architectures">
        {ARCHITECTURES.map((arch) => {
          const active = arch.id === activeId
          return (
            <button
              key={arch.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(arch.id)}
              className={`rounded-lg border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? 'border-cyan-500 bg-cyan-500/15 text-cyan-400'
                  : dark
                    ? 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {arch.name}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        className={`mt-6 rounded-2xl border p-6 ${
          dark ? 'border-slate-800 bg-slate-900/40' : 'border-slate-200 bg-white'
        }`}
      >
        <p className={`text-sm ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{current.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {current.layers.map((layer, idx) => (
            <div key={layer.title} className="flex items-center gap-3">
              <div
                className={`rounded-xl border px-4 py-3 ${
                  dark ? 'border-slate-800 bg-slate-950/80' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="text-xs font-semibold text-cyan-400">{layer.title}</div>
                <div className={`mt-1 text-xs ${dark ? 'text-slate-300' : 'text-slate-700'}`}>{layer.detail}</div>
              </div>
              {idx < current.layers.length - 1 && (
                <ArrowRight className={`hidden h-4 w-4 shrink-0 sm:block ${dark ? 'text-slate-600' : 'text-slate-400'}`} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
