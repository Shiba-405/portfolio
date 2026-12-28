import { useState } from 'react'
import { ChevronDown, ChevronUp, Eye, HeartPulse, Smartphone, Globe, Cpu } from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'

const PROJECT_ICONS = {
  omniscientia: Eye,
  'connected-care': HeartPulse,
  'mobile-automation': Smartphone,
  'api-automation': Globe,
  'ai-qa-automation': Cpu,
}

export default function Projects({ dark }) {
  const [expandedId, setExpandedId] = useState(PROJECTS[0].id)

  const toggle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="projects" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Featured Projects</h2>
      <p className={`mt-2 text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
        Select any project to expand its QA architecture, technical challenges, and measurable impact.
      </p>

      <div className="mt-8 space-y-5">
        {PROJECTS.map((project, index) => {
          const isOpen = expandedId === project.id
          const cs = project.caseStudy
          const Icon = PROJECT_ICONS[project.id] || Cpu
          const isFeatured = index === 0

          return (
            <article
              key={project.id}
              className={`rounded-2xl border transition ${
                isFeatured
                  ? dark
                    ? 'border-cyan-500/40 bg-slate-900/70 shadow-lg shadow-cyan-500/5'
                    : 'border-cyan-500/50 bg-white shadow-md'
                  : dark
                    ? 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                    : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(project.id)}
                aria-expanded={isOpen}
                aria-controls={`case-study-${project.id}`}
                className="flex w-full items-start justify-between gap-4 p-6 text-left"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`mt-0.5 hidden shrink-0 rounded-xl border p-3 sm:block ${
                      dark
                        ? 'border-slate-800 bg-slate-950 text-cyan-400'
                        : 'border-slate-200 bg-cyan-50 text-cyan-600'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-xs font-medium text-cyan-400">
                        {project.domain}
                      </span>
                      {project.flagship && (
                        <span className="inline-block rounded-full bg-blue-500/15 px-2.5 py-0.5 text-xs font-semibold text-blue-400">
                          Flagship Case Study
                        </span>
                      )}
                    </div>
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
                </div>
                <span
                  className={`mt-1 shrink-0 rounded-lg p-2 ${
                    dark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </span>
              </button>

              {isOpen && (
                <div
                  id={`case-study-${project.id}`}
                  className={`border-t px-6 py-6 text-sm ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}
                >
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                          Overview &amp; Business Problem
                        </h4>
                        <p className={`mt-1.5 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {cs.overview} {cs.businessProblem}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                          My Responsibilities
                        </h4>
                        <ul className={`mt-1.5 list-disc space-y-1.5 pl-5 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {cs.responsibilities.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                          Approach &amp; Testing Strategy
                        </h4>
                        <p className={`mt-1.5 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {cs.strategy}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                          Technical Challenges &amp; Solution
                        </h4>
                        <p className={`mt-1.5 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          <strong className={dark ? 'text-slate-200' : 'text-slate-800'}>Challenge:</strong> {cs.challenges}
                        </p>
                        <p className={`mt-1.5 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          <strong className={dark ? 'text-slate-200' : 'text-slate-800'}>Solution:</strong> {cs.solutions}
                        </p>
                      </div>
                      <div
                        className={`rounded-xl border p-4 ${
                          dark ? 'border-cyan-500/30 bg-cyan-500/5' : 'border-cyan-200 bg-cyan-50'
                        }`}
                      >
                        <span className="font-semibold text-cyan-400">Outcome &amp; Impact: </span>
                        <span className={dark ? 'text-slate-200' : 'text-slate-800'}>{cs.impact}</span>
                      </div>
                      {project.cvDimensions && (
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                            Computer Vision Testing Dimensions
                          </h4>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {project.cvDimensions.map((dim) => (
                              <span
                                key={dim}
                                className={`rounded-md border px-2 py-1 text-xs font-medium ${
                                  dark
                                    ? 'border-cyan-500/30 bg-slate-950 text-cyan-300'
                                    : 'border-cyan-200 bg-cyan-50 text-cyan-800'
                                }`}
                              >
                                {dim}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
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
