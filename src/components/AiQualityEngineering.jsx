import { Cpu } from 'lucide-react'
import { AI_WORKFLOW_STEPS } from '../data/portfolioData'

export default function AiQualityEngineering({ dark }) {
  return (
    <section id="ai-qa" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <div className="flex items-center gap-2.5">
        <Cpu className="h-6 w-6 text-cyan-400" />
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">AI-Driven Quality Engineering</h2>
      </div>
      <p className={`mt-2 max-w-3xl text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
        Practical, human-in-the-loop applications of Generative AI and Computer Vision benchmarking across the QA lifecycle.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AI_WORKFLOW_STEPS.map((item) => (
          <div
            key={item.step}
            className={`rounded-2xl border p-5 transition ${
              dark
                ? 'border-slate-800 bg-slate-900/40 hover:border-cyan-500/40'
                : 'border-slate-200 bg-white hover:border-cyan-500/50'
            }`}
          >
            <div className="text-xs font-bold tracking-wider text-cyan-400">STEP {item.step}</div>
            <h3 className="mt-2 text-sm font-semibold">{item.title}</h3>
            <p className={`mt-2 text-xs leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
