import { Mail, Phone, MapPin, Code2, Sparkles, ArrowRight, Terminal, Award, Briefcase, GraduationCap, Download } from 'lucide-react'

const EXPERIENCE = [
  {
    role: 'Senior QA Automation Engineer',
    company: 'CodeElan Technologies Pvt. Ltd.',
    period: 'Oct 2024 – Present',
    highlights: [
      'Architected scalable POM-based Selenium framework with Jenkins CI/CD, parallel execution, and reporting dashboards — reducing test maintenance by 40%.',
      'Leveraged Generative AI to auto-generate automation scripts, edge-case scenarios, and reusable test utilities.',
      'Prompt-engineered AI debugging workflows for log analysis and failure pattern recognition, cutting root-cause identification time by 35%.',
      'Automated "Connected Care" healthcare platform using Playwright + Java, cutting manual testing effort by 45%.',
      'Developed mobile automation test scripts using Appium with Java for Android application workflows.',
    ],
  },
  {
    role: 'Automation Testing Engineer',
    company: 'ACME Minds',
    period: 'Apr 2024 – Oct 2024',
    highlights: [
      'Developed and maintained Selenium-Cucumber automation frameworks across multiple enterprise applications, reducing repetitive manual testing by 50%.',
      'Managed full defect lifecycle in Jira, improving resolution turnaround by 20% and applying AI tooling to supplement exploratory testing.',
    ],
  },
  {
    role: 'Senior Test Engineer',
    company: 'Test Yantra Software Solutions',
    period: 'Jul 2023 – Mar 2024',
    highlights: [
      'Designed scalable automation frameworks reducing execution time by 25%; contributed to Azure DevOps CI/CD setup for nightly runs.',
      'Introduced prompt-driven test-data generation for boundary and negative scenarios, increasing high-risk edge-case coverage by ~30%.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Bectron Technology',
    period: 'Feb 2021 – Jun 2023',
    highlights: [
      'Automated UI and functional workflows with Selenium, reducing regression cycle time by 35% across multiple application modules.',
      'Managed source code versioning with Git and collaborated in Agile Scrum ceremonies.',
    ],
  },
]

const PROJECTS = [
  {
    title: 'Omni Scientia AI — Computer Vision Platform',
    domain: 'Computer Vision / AI',
    description:
      'Built end-to-end UI and API automation for AI-based video/image analytics. Improved regression efficiency by 40% using Generative AI workflows for test generation, data synthesis, and defect triage.',
    tags: ['Selenium', 'TestNG', 'Rest Assured', 'Postman'],
  },
  {
    title: 'Perfectus Studio — AI-Assisted QA Platform',
    domain: 'QA Automation / AI',
    description:
      'Built a QA automation platform leveraging Generative AI for prompt-driven Selenium locator generation, API scenario creation, edge-case discovery, and intelligent debugging workflows.',
    tags: ['Generative AI', 'Prompt Engineering', 'Playwright'],
  },
  {
    title: 'Connected Care — Healthcare Platform',
    domain: 'Healthcare',
    description:
      'Automated appointment scheduling, patient-doctor communication, and medical records validation. Achieved 45% reduction in manual testing effort with full cross-browser coverage.',
    tags: ['Playwright', 'Java', 'AI Log Analysis'],
  },
  {
    title: 'CU Club — Community-First Social Platform',
    domain: 'Social / Community',
    description:
      'End-to-end QA coverage for a bilingual (English/Hindi) community platform featuring 300+ clubs across 19 categories, covering mobile journeys, APIs, and personalized feeds.',
    tags: ['Appium', 'Java', 'API & Mobile QA'],
  },
  {
    title: 'Insurance App',
    domain: 'Insurance',
    description:
      'Built a BDD automation framework for insurance workflows, increasing regression coverage by 50% across policy and claims journeys.',
    tags: ['Selenium', 'Cucumber BDD', 'TestNG'],
  },
  {
    title: 'CRM Insider',
    domain: 'CRM / Enterprise',
    description:
      'Automated CRM workflows across customer, stock, and sales modules, achieving a 30% improvement in defect detection via UI and API validation.',
    tags: ['Selenium', 'Rest Assured', 'TestNG'],
  },
]

const SKILL_GROUPS = [
  {
    label: 'Automation Tools',
    items: ['Selenium WebDriver', 'Playwright', 'Appium', 'Rest Assured', 'Postman'],
  },
  {
    label: 'Programming & Frameworks',
    items: ['Java', 'Maven', 'TestNG', 'Cucumber BDD', 'Page Object Model (POM)', 'Hybrid Frameworks'],
  },
  {
    label: 'AI-Augmented QA',
    items: ['Generative AI for Testing', 'Prompt Engineering', 'AI-Assisted Debugging', 'Intelligent Locator Strategy', 'OpenAI Codex', 'Antigravity'],
  },
  {
    label: 'CI/CD & DevOps',
    items: ['Jenkins', 'Azure DevOps', 'GitHub', 'Git', 'Jira'],
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 text-lg font-bold tracking-tight text-white">
            <Code2 className="h-5 w-5 text-indigo-400" />
            <span>Shiba Shankar Mohapatra</span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-slate-300 sm:flex">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#experience" className="transition hover:text-white">Experience</a>
            <a href="#projects" className="transition hover:text-white">Projects</a>
            <a href="#skills" className="transition hover:text-white">Skills</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="py-20 sm:py-28">
          <div className="flex flex-col-reverse items-start gap-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                SeU Certified Selenium Engineer with Java
              </div>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Shiba Shankar{' '}
                <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  Mohapatra
                </span>
              </h1>
              <p className="mt-3 text-lg font-medium text-indigo-300">
                Senior QA Automation Engineer | Playwright | Selenium | AI-Driven Automation
              </p>
              <p className="mt-5 leading-relaxed text-slate-400">
                5+ years in software testing and 4+ years architecting scalable UI, API, and mobile automation frameworks. Specializing in integrating Generative AI into the QA lifecycle to cut manual effort by 45% and boost regression coverage by 50%.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="./Shiba_Shankar_Mohapatra_Resume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            <div className="shrink-0">
              <div className="relative h-44 w-44 overflow-hidden rounded-2xl border-2 border-indigo-500/40 bg-slate-900 shadow-2xl shadow-indigo-500/10 sm:h-52 sm:w-52">
                <img
                  src="./profile.jpg"
                  alt="Shiba Shankar Mohapatra"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-slate-800/80 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">About Me</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-400">
            Based in Jaipur, India, I build resilient test automation frameworks across healthcare, CRM, insurance, computer vision, and social platforms. By combining deep engineering fundamentals in Selenium, Playwright, Appium, and Rest Assured with Generative AI and prompt engineering, I help teams ship faster with higher confidence.
          </p>
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-indigo-400" /> Jaipur, India
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-indigo-400" /> B. Tech, Mechanical Engineering (BPUT, 2016)
            </span>
            <span className="inline-flex items-center gap-2">
              <Award className="h-4 w-4 text-indigo-400" /> SeU Certified Selenium Engineer
            </span>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="border-t border-slate-800/80 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Experience</h2>
          <div className="mt-10 space-y-8">
            {EXPERIENCE.map((job) => (
              <div
                key={`${job.company}-${job.period}`}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                      <Briefcase className="h-4 w-4 text-indigo-400" />
                      {job.role}
                    </h3>
                    <p className="text-sm font-medium text-indigo-300">{job.company}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-400">{job.period}</span>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-400">
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-slate-800/80 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Key Projects</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700 hover:bg-slate-900"
              >
                <div>
                  <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                    {project.domain}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.description}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-slate-800/80 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Skills &amp; Capabilities</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-300">
                  {group.label}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-sm font-medium text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-800/80 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Get in Touch</h2>
          <p className="mt-4 max-w-xl text-slate-400">
            Open to Senior QA Automation &amp; AI-Driven Testing opportunities. Feel free to reach out directly.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:shibasm54@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              <Mail className="h-4 w-4" /> shibasm54@gmail.com
            </a>
            <a
              href="tel:+917008355172"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              <Phone className="h-4 w-4" /> +91-7008355172
            </a>
            <a
              href="https://github.com/Shiba-405"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              <Terminal className="h-4 w-4" /> GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Shiba Shankar Mohapatra. Built with React &amp; Tailwind CSS.
      </footer>
    </div>
  )
}
