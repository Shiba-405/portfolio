import { useState } from 'react'
import { ArrowDown, Layers } from 'lucide-react'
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
        Interactive vertical architecture diagrams showing how my frameworks separate test scripts, page objects, utilities, test data, execution, reporting, and CI/CD.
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
        className={`mt-6 rounded-2xl border p-6 sm:p-8 ${
          dark ? 'border-slate-800 bg-slate-900/40' : 'border-slate-200 bg-white'
        }`}
      >
        <p className={`text-sm font-medium ${dark ? 'text-slate-300' : 'text-slate-700'}`}>{current.description}</p>

        <div className="mt-6 mx-auto max-w-2xl space-y-2">
          {current.layers.map((layer, idx) => (
            <div key={layer.title} className="flex flex-col items-center">
              <div
                className={`flex w-full items-center justify-between gap-4 rounded-xl border px-5 py-3.5 transition ${
                  dark
                    ? 'border-slate-800 bg-slate-950/80 hover:border-cyan-500/40'
                    : 'border-slate-200 bg-slate-50 hover:border-cyan-500/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cyan-500/15 text-xs font-bold text-cyan-400">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-semibold">{layer.title}</span>
                </div>
                <span className={`text-right text-xs sm:text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {layer.detail}
                </span>
              </div>
              {idx < current.layers.length - 1 && (
                <ArrowDown className={`my-1 h-4 w-4 ${dark ? 'text-cyan-500/60' : 'text-cyan-600/60'}`} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
