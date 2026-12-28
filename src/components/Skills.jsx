import { SKILL_CATEGORIES } from '../data/portfolioData'

export default function Skills({ dark }) {
  return (
    <section id="skills" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Technical Skills</h2>
      <p className={`mt-2 text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
        Core technologies, frameworks, and AI-augmented testing capabilities.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.title}
            className={`rounded-2xl border p-6 transition ${
              dark
                ? 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              {category.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    dark
                      ? 'border-slate-800 bg-slate-900 text-slate-200'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
