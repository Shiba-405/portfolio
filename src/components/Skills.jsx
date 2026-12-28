import { Bot, Code2, Globe, Layers, Wrench, Cpu } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolioData'

const CATEGORY_ICONS = {
  Automation: Bot,
  Programming: Code2,
  'API Testing': Globe,
  'Framework & Architecture': Layers,
  'DevOps & Tools': Wrench,
  'AI & Advanced Testing': Cpu,
}

export default function Skills({ dark }) {
  return (
    <section id="skills" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Technical Skills</h2>
      <p className={`mt-2 text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
        Core technologies, automation frameworks, and AI-augmented testing capabilities.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.title] || Code2
          return (
            <div
              key={category.title}
              className={`rounded-2xl border p-6 transition ${
                dark
                  ? 'border-slate-800 bg-slate-900/40 hover:border-cyan-500/40 hover:bg-slate-900/70'
                  : 'border-slate-200 bg-white hover:border-cyan-500/50'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`rounded-lg p-2 ${
                    dark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-50 text-cyan-600'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {category.title}
                </h3>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      dark
                        ? 'border-slate-800 bg-slate-950/70 text-slate-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
