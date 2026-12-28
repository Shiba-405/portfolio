import { PROFILE } from '../data/portfolioData'

export default function Footer({ dark }) {
  return (
    <footer
      className={`border-t py-8 text-center text-xs ${
        dark ? 'border-slate-800/80 text-slate-500' : 'border-slate-200 text-slate-500'
      }`}
    >
      © {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Tailwind CSS.
    </footer>
  )
}
