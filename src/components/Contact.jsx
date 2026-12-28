import { Mail, Phone, Terminal, Download } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function Contact({ dark }) {
  return (
    <section id="contact" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <div
        className={`rounded-2xl border p-8 sm:p-10 ${
          dark
            ? 'border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950'
            : 'border-slate-200 bg-gradient-to-br from-slate-50 to-white'
        }`}
      >
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Let&apos;s Build Quality into Every Release.
        </h2>
        <p className={`mt-3 max-w-2xl text-sm leading-relaxed sm:text-base ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
          Open to Senior QA Automation Engineer &amp; SDET opportunities. Reach out directly via email, phone, or GitHub.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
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
