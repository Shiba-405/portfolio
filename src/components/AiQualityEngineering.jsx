import { useState } from 'react'
import { Cpu, ArrowRight, Eye } from 'lucide-react'
import { AI_WORKFLOW_STEPS } from '../data/portfolioData'

const PIPELINE_STAGES = [
  'Requirements',
  'AI-assisted Test Case Generation',
  'Automation Script Assistance',
  'Test Execution',
  'Result Validation',
]

export default function AiQualityEngineering({ dark }) {
  const [selectedStage, setSelectedStage] = useState(0)

  return (
    <section id="ai-qa" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <div className="flex items-center gap-2.5">
        <Cpu className="h-6 w-6 text-cyan-400" />
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">AI-Driven Quality Engineering</h2>
      </div>
      <p className={`mt-2 max-w-3xl text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
        Practical applications of AI across the QA workflow. AI assists engineering productivity and does not replace validation by the QA engineer.
      </p>

      {/* Interactive QA Pipeline */}
      <div
        className={`mt-6 rounded-2xl border p-5 ${
          dark ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-white'
        }`}
      >
        <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
          AI-Assisted QA Workflow
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {PIPELINE_STAGES.map((stage, idx) => {
            const active = selectedStage === idx
            return (
              <div key={stage} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedStage(idx)}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-400'
                      : dark
                        ? 'border-slate-800 bg-slate-950/80 text-slate-300 hover:border-slate-700'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {stage}
                </button>
                {idx < PIPELINE_STAGES.length - 1 && (
                  <ArrowRight className={`hidden h-3.5 w-3.5 sm:block ${dark ? 'text-slate-600' : 'text-slate-400'}`} />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* 8-Step Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* Practical Computer Vision Testing Callout */}
      <div
        className={`mt-6 flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between ${
          dark ? 'border-cyan-500/30 bg-cyan-500/5' : 'border-cyan-200 bg-cyan-50'
        }`}
      >
        <div className="flex items-start gap-3">
          <Eye className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
          <div>
            <h3 className="text-sm font-semibold text-cyan-400">Computer Vision Testing in Practice</h3>
            <p className={`mt-1 text-xs leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
              Hands-on validation of Face Recognition, Intrusion Detection, ANPR, Crowd Management, and PPE Detection models—evaluating false positives/negatives across low-light, distance, and image quality variations.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
