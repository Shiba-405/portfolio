import { MapPin, GraduationCap, Award } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function About({ dark }) {
  return (
    <section id="about" className={`border-t py-16 ${dark ? 'border-slate-800/80' : 'border-slate-200'}`}>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">About Me</h2>
      <div className={`mt-5 max-w-4xl space-y-4 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
        <p>
          I am a Senior QA Automation Engineer with 5+ years in software testing and 4+ years architecting scalable
          Java-based automation frameworks across web, mobile, and API layers. My focus is building clean, reusable
          components with Page Object Model, ThreadLocal driver management, parallel execution, and CI/CD integration.
        </p>
        <p>
          Beyond traditional test automation, I apply AI-assisted quality engineering—using prompt-driven test-case
          generation, intelligent locator optimization, and log analysis—alongside hands-on Computer Vision product
          testing in Agile, cross-functional teams.
        </p>
      </div>
      <div className={`mt-6 flex flex-wrap gap-6 text-sm ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
        <span className="inline-flex items-center gap-2">
          <MapPin className="h-4 w-4 text-cyan-400" /> {PROFILE.location}
        </span>
        <span className="inline-flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-cyan-400" /> {PROFILE.education}
        </span>
        <span className="inline-flex items-center gap-2">
          <Award className="h-4 w-4 text-cyan-400" /> {PROFILE.certification}
        </span>
      </div>
    </section>
  )
}
