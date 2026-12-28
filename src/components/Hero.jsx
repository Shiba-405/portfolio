import { ArrowRight, Download, Mail, Terminal, Sparkles, ShieldCheck, Globe } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function Hero({ dark }) {
  return (
    <section className="py-14 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{PROFILE.certification}</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {PROFILE.headline}
          </h1>

          <p className="mt-3 text-base font-semibold text-cyan-400 sm:text-lg">
            {PROFILE.name} · {PROFILE.role}
          </p>

          <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            {PROFILE.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {PROFILE.heroHighlights.map((item) => (
              <span
                key={item}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                  dark
                    ? 'border-slate-800 bg-slate-900/90 text-slate-300 hover:border-cyan-500/40'
                    : 'border-slate-200 bg-slate-100 text-slate-700 hover:border-cyan-500/50'
                }`}
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download
              className={`inline-flex items-center gap-2 rounded-lg border px-6 py-3 text-sm font-semibold transition ${
                dark
                  ? 'border-slate-700 bg-slate-900 text-slate-100 hover:border-cyan-500/50 hover:bg-slate-800'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Download className="h-4 w-4" />
              Download Résumé
            </a>
            <a
              href="#contact"
              className={`inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition ${
                dark
                  ? 'border-slate-700 bg-slate-900 text-slate-100 hover:border-cyan-500/50 hover:bg-slate-800'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition ${
                dark
                  ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Globe className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition ${
                dark
                  ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Terminal className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div
            className={`relative rounded-2xl border p-3 shadow-2xl ${
              dark
                ? 'border-slate-800 bg-slate-900/70 shadow-cyan-500/10'
                : 'border-slate-200 bg-white shadow-slate-200/60'
            }`}
          >
            <div className="h-64 w-64 overflow-hidden rounded-xl sm:h-72 sm:w-72">
              <img
                src="./profile.jpg"
                alt={PROFILE.name}
                loading="eager"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div
              className={`mt-3 flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs ${
                dark ? 'border-slate-800 bg-slate-950/80 text-slate-300' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-4 w-4 text-cyan-400" />
                {PROFILE.location}
              </span>
              <span className="text-cyan-400 font-semibold">QA &amp; SDET</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
