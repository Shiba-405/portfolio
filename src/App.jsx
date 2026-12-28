import { Mail, ExternalLink, Code2, Sparkles, ArrowRight, Terminal, Globe } from 'lucide-react'

const PROJECTS = [
  {
    title: 'Project One',
    description: 'A full-stack web application built with React, Node.js, and PostgreSQL featuring real-time updates.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Project Two',
    description: 'An interactive data visualization dashboard with custom charts, filtering, and CSV export.',
    tags: ['Vite', 'D3.js', 'REST API'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Project Three',
    description: 'A lightweight CLI & web utility that automates developer workflows and deployment pipelines.',
    tags: ['Node.js', 'GitHub Actions', 'Docker'],
    liveUrl: '#',
    repoUrl: '#',
  },
]

const SKILLS = [
  'React', 'TypeScript', 'JavaScript', 'Tailwind CSS',
  'Node.js', 'Python', 'Git & GitHub', 'PostgreSQL',
  'REST APIs', 'Docker', 'Vite', 'CI/CD',
]

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 text-lg font-bold tracking-tight text-white">
            <Code2 className="h-5 w-5 text-indigo-400" />
            <span>YourName</span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-slate-300 sm:flex">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#projects" className="transition hover:text-white">Projects</a>
            <a href="#skills" className="transition hover:text-white">Skills</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="py-24 sm:py-32">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            Available for new opportunities
          </div>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Hi, I&apos;m <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Your Name</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            I&apos;m a software developer focused on building fast, accessible, and thoughtfully designed web applications.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              Get in Touch
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-slate-800/80 py-20">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">About Me</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-400">
            Replace this paragraph with a short bio about your background, what you love building, and the kind of problems you enjoy solving. You can customize all text, links, and projects directly in <code className="rounded bg-slate-800 px-1.5 py-0.5 text-sm text-indigo-300">src/App.jsx</code>.
          </p>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-slate-800/80 py-20">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Featured Projects</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700 hover:bg-slate-900"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-4 border-t border-slate-800/80 pt-4 text-sm font-medium">
                  <a href={project.liveUrl} className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300">
                    <ExternalLink className="h-4 w-4" /> Live Demo
                  </a>
                  <a href={project.repoUrl} className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white">
                    <Terminal className="h-4 w-4" /> Code
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-slate-800/80 py-20">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Skills &amp; Tools</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-800/80 py-20">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Get in Touch</h2>
          <p className="mt-4 max-w-xl text-slate-400">
            Have a project in mind or just want to say hi? Feel free to reach out via email or connect on GitHub and LinkedIn.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:you@example.com"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              <Mail className="h-4 w-4" /> Email Me
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              <Terminal className="h-4 w-4" /> GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              <Globe className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Your Name. Built with React &amp; Tailwind CSS.
      </footer>
    </div>
  )
}
