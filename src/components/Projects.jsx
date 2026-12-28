import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'

export default function Projects({ dark }) {
  const [expandedId, setExpandedId] = useState(PROJECTS[0].id)

  const toggle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="projects" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Featured Projects</h2>
      <p className={`mt-2 text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
        Select any project to expand its full QA architecture &amp; engineering case study.
      </p>

      <div className="mt-8 space-y-5">
        {PROJECTS.map((project) => {
          const isOpen = expandedId === project.id
          const cs = project.caseStudy

          return (
            <article
              key={project.id}
              className={`rounded-2xl border transition ${
                dark
                  ? 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(project.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 p-6 text-left"
              >
                <div>
                  <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-xs font-medium text-cyan-400">
                    {project.domain}
                  </span>
                  <h3 className="mt-2.5 text-lg font-semibold sm:text-xl">{project.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                          dark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <span className={`mt-1 shrink-0 rounded-lg p-1.5 ${dark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </span>
              </button>

              {isOpen && (
                <div className={`border-t px-6 py-6 text-sm ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold text-cyan-400">Overview &amp; Business Problem</h4>
                      <p className={`mt-1.5 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                        {cs.overview} {cs.businessProblem}
                      </p>

                      <h4 className="mt-4 font-semibold text-cyan-400">My Responsibilities</h4>
                      <ul className={`mt-1.5 list-disc space-y-1 pl-5 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                        {cs.responsibilities.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-cyan-400">Testing Strategy</h4>
                        <p className={`mt-1 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {cs.strategy}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-cyan-400">Challenges &amp; Solutions</h4>
                        <p className={`mt-1 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          <strong className={dark ? 'text-slate-200' : 'text-slate-800'}>Challenge:</strong> {cs.challenges}
                        </p>
                        <p className={`mt-1 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          <strong className={dark ? 'text-slate-200' : 'text-slate-800'}>Solution:</strong> {cs.solutions}
                        </p>
                      </div>
                      <div className={`rounded-xl border p-3.5 ${dark ? 'border-cyan-500/30 bg-cyan-500/5' : 'border-cyan-200 bg-cyan-50'}`}>
                        <span className="font-semibold text-cyan-400">Measurable Impact: </span>
                        <span className={dark ? 'text-slate-200' : 'text-slate-800'}>{cs.impact}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
