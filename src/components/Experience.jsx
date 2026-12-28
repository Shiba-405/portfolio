import { Briefcase } from 'lucide-react'
import { EXPERIENCE } from '../data/portfolioData'

export default function Experience({ dark }) {
  return (
    <section id="experience" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Professional Experience</h2>
      <p className={`mt-2 text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
        Career progression across enterprise QA automation, AI-assisted testing, and Computer Vision products.
      </p>

      <div className={`relative mt-10 space-y-8 border-l-2 pl-6 sm:pl-8 ${dark ? 'border-slate-800' : 'border-slate-200'}`}>
        {EXPERIENCE.map((job, idx) => {
          const isCurrent = idx === 0
          return (
            <div key={`${job.company}-${job.period}`} className="relative">
              <span
                className={`absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[41px] ${
                  isCurrent
                    ? 'border-cyan-400 bg-cyan-400/20'
                    : dark
                      ? 'border-slate-700 bg-slate-900'
                      : 'border-slate-300 bg-white'
                }`}
              >
                {isCurrent && <span className="h-2 w-2 rounded-full bg-cyan-400" />}
              </span>

              <div
                className={`rounded-2xl border p-6 transition ${
                  isCurrent
                    ? dark
                      ? 'border-cyan-500/40 bg-slate-900/70'
                      : 'border-cyan-500/50 bg-white shadow-sm'
                    : dark
                      ? 'border-slate-800 bg-slate-900/40'
                      : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="flex items-center gap-2 text-lg font-semibold">
                        <Briefcase className="h-4 w-4 text-cyan-400" />
                        {job.role}
                      </h3>
                      {isCurrent && (
                        <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-xs font-semibold text-cyan-400">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-cyan-400">{job.company}</p>
                  </div>
                  <span className={`text-xs font-medium ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {job.period}
                  </span>
                </div>

                <ul className={`mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
