import { Mail, Phone, Terminal, Download, Globe } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function Contact({ dark }) {
  return (
    <section id="contact" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <div
        className={`rounded-2xl border p-8 sm:p-12 ${
          dark
            ? 'border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950'
            : 'border-slate-200 bg-gradient-to-br from-slate-50 to-white'
        }`}
      >
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Let&apos;s Build Quality into Every Release.
          </h2>
          <p className={`mt-3 text-sm leading-relaxed sm:text-base ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            Open to Senior QA Automation Engineer &amp; SDET roles. Reach out directly to discuss automation architecture, AI-driven testing, or quality engineering leadership.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
          >
            <Mail className="h-4 w-4" />
            {PROFILE.email}
          </a>
          <a
            href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
            className={`inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition ${
              dark
                ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600 hover:bg-slate-800'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Phone className="h-4 w-4" />
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition ${
              dark
                ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600 hover:bg-slate-800'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Globe className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition ${
              dark
                ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600 hover:bg-slate-800'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Terminal className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={PROFILE.resumeUrl}
            download
            className={`inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition ${
              dark
                ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600 hover:bg-slate-800'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Download className="h-4 w-4" />
            Download Résumé
          </a>
        </div>
      </div>
    </section>
  )
}
