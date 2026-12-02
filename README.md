# Devender — Monolith 2.0

A responsive personal portfolio built with React, Vite, and the existing
Tailwind CSS toolchain; Monolith 2.0’s visual system is defined in its own
stylesheet. No deployment is performed by this project setup.

## Features

- Editorial dark/light design with a persisted theme preference.
- Responsive navigation, section progress, and scroll reveals that respect
  reduced-motion preferences.
- Keyboard-accessible skip navigation and a reduced-motion-aware back-to-top
  control.
- Experience, project, skills, education, and certification sections.
- Filterable project case studies with workflow visuals, expandable details, and
  repository links where a public repository is available.
- Research interests presented as exploration areas, not publication claims.
- Interactive reference architecture explorer.
- Searchable command palette (`Ctrl+K` / `⌘K`).
- Safe portfolio terminal with command history; it does not execute operating
  system commands.
- Public GitHub profile and repository data with loading and error states.
- Resume preview and download from `public/resume.pdf`.
- Validated contact form with an email-client fallback and optional Formspree
  endpoint.
- Search metadata, Open Graph and Twitter descriptions, Person structured data,
  sitemap, robots rules, focus styles, and a custom favicon.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```powershell
npm install
npm run dev
```

Vite prints the local URL after startup. Create and verify a production build
with:

```powershell
npm run build
npm run preview
```

## Contact form configuration

The form opens a prefilled email when no endpoint is configured. To connect a
Formspree form later:

1. Copy `.env.example` to `.env`.
2. Set `VITE_FORMSPREE_ENDPOINT` to the Formspree endpoint for the form.
3. Restart the Vite server and test a submission.

Vite variables prefixed with `VITE_` are included in browser code. Use only a
public form endpoint here; never put private credentials or API secrets in a
`VITE_` variable. `.env` files are ignored by Git.

## Content and source layout

- `src/data/portfolio.js` — portfolio profile, work history, projects, skills,
  research interests, education, credentials, and terminal commands.
- `src/components/monolith/` — navigation and reusable portfolio sections and
  interactions.
- `src/App.jsx` — page composition, theme persistence, global keyboard
  shortcuts, and reveal behavior.
- `src/monolith.css` — Monolith design system and responsive styles.
- `index.html` — search and social metadata plus Person structured data.
- `public/resume.pdf` — downloadable resume.
- `public/favicon.svg` — portfolio favicon.
- `public/social-preview.svg` — social-sharing preview artwork.
- `public/robots.txt` and `public/sitemap.xml` — crawler guidance and sitemap.

Keep project descriptions and achievements factual. Repository links are
checked against GitHub; architecture examples are labeled as conceptual unless
a project-specific design has been verified. GitHub profile/repository
information comes from the unauthenticated public API, so rate limits and
network failures are handled without fabricated fallback statistics. Project
visuals are illustrative workflow summaries, not screenshots or measured
results.

## Quality checks

```powershell
npm run build
git diff --check
```

Review the diff and run the local site before committing. Stage only intended
portfolio files; do not stage `.venv/`, local environment files, or unrelated
artifacts. Deployment requires separate approval.
