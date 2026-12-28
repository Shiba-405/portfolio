# Shiba Shankar Mohapatra — Senior QA Automation Engineer | SDET Portfolio

Live portfolio: **https://shiba-405.github.io/portfolio/**

A modern, recruiter-focused portfolio built with **React**, **Vite**, and **Tailwind CSS 4**, highlighting QA automation framework architecture, API & mobile testing, AI-assisted quality engineering, and Computer Vision product validation.

## Technology Stack
- **Frontend**: React 19, Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`)
- **Icons**: `lucide-react`
- **Linting**: `oxlint`
- **Deployment**: GitHub Actions → GitHub Pages

## Project Structure
```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── public/
│   ├── profile.jpg                # Profile photo
│   └── Shiba_Shankar_Mohapatra_Resume.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Responsive navigation + theme toggle
│   │   ├── Hero.jsx               # Hero headline, CTAs & profile card
│   │   ├── Achievements.jsx       # Key QA & automation metrics
│   │   ├── About.jsx              # Professional summary
│   │   ├── Skills.jsx             # Categorized technical skills
│   │   ├── Projects.jsx           # Flagship OmniScientia case study & projects
│   │   ├── Architecture.jsx       # Vertical framework architecture diagrams
│   │   ├── AiQualityEngineering.jsx # AI-assisted QA workflow
│   │   ├── Experience.jsx         # Vertical career timeline
│   │   ├── Contact.jsx            # Contact CTA & résumé download
│   │   ├── Footer.jsx             # Footer
│   │   └── ScrollToTop.jsx        # Floating back-to-top button
│   ├── data/
│   │   └── portfolioData.js       # Centralized portfolio content
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── index.html                     # SEO & Open Graph metadata
```

## Local Setup
```bash
npm install
npm run dev
```

## Build & Lint
```bash
npm run lint
npm run build
```

## Deployment
Configured for **GitHub Pages** (`base: './'` in `vite.config.js`). Pushing to `main` triggers `.github/workflows/deploy.yml` to build `dist/` and deploy to **https://shiba-405.github.io/portfolio/**.
