import { ArrowRight, Download, Mail, Terminal, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function Hero({ dark }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="flex flex-col-reverse items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-400">
            <Sparkles className="h-3.5 w-3.5" />
            {PROFILE.certification}
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {PROFILE.role.split('|')[0].trim()}{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              | SDET
            </span>
          </h1>

          <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            {PROFILE.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {PROFILE.heroHighlights.map((item) => (
              <span
                key={item}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                  dark
                    ? 'border-slate-800 bg-slate-900/80 text-slate-300'
                    : 'border-slate-200 bg-slate-100 text-slate-700'
                }`}
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download
              className={`inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition ${
                dark
                  ? 'border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-600 hover:bg-slate-800'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Download className="h-4 w-4" />
              Download Résumé
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition ${
                dark
                  ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Terminal className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition ${
                dark
                  ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>
        </div>

        <div className="shrink-0">
          <div className="relative h-48 w-48 overflow-hidden rounded-2xl border-2 border-cyan-500/40 bg-slate-900 shadow-2xl shadow-cyan-500/10 sm:h-56 sm:w-56">
            <img
              src="./profile.jpg"
              alt={PROFILE.name}
              loading="eager"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
