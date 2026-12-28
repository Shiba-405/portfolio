import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Achievements from './components/Achievements'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Architecture from './components/Architecture'
import AiQualityEngineering from './components/AiQualityEngineering'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  const [dark, setDark] = useState(true)

  return (
    <div
      className={`min-h-screen transition-colors ${
        dark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <Navbar dark={dark} onToggleTheme={() => setDark((d) => !d)} />
      <main className="mx-auto max-w-6xl px-6">
        <Hero dark={dark} />
        <Achievements dark={dark} />
        <About dark={dark} />
        <Skills dark={dark} />
        <Projects dark={dark} />
        <Architecture dark={dark} />
        <AiQualityEngineering dark={dark} />
        <Experience dark={dark} />
        <Contact dark={dark} />
      </main>
      <Footer dark={dark} />
      <ScrollToTop dark={dark} />
    </div>
  )
}
