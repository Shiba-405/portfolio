import { Briefcase } from 'lucide-react'
import { EXPERIENCE } from '../data/portfolioData'

export default function Experience({ dark }) {
  return (
    <section id="experience" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Professional Experience</h2>
      <div className="mt-8 space-y-6">
        {EXPERIENCE.map((job) => (
          <div
            key={`${job.company}-${job.period}`}
            className={`rounded-2xl border p-6 ${
              dark ? 'border-slate-800 bg-slate-900/40' : 'border-slate-200 bg-white'
            }`}
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <Briefcase className="h-4 w-4 text-cyan-400" />
                  {job.role}
                </h3>
                <p className="text-sm font-medium text-cyan-400">{job.company}</p>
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
        ))}
      </div>
    </section>
  )
}
