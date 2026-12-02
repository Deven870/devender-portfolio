# Monolith 2.0 quick reference

## Design system

- Background: `#101112`
- Surface: `#181A1C`
- Text: `#F4F2EC`
- Accent: `#FF713B`
- Secondary text: `#898A86`

The light theme is available from the header and is saved in browser storage.
Responsive breakpoints and reduced-motion behavior are defined in
`src/monolith.css`.

## Keyboard controls

| Shortcut | Action |
| --- | --- |
| `Ctrl+K` / `⌘K` | Open the searchable command palette |
| `Escape` | Close the palette or terminal |
| `` ` `` | Toggle the portfolio terminal when focus is outside a form field |
| `↑` / `↓` in terminal | Browse command history |

The terminal accepts only portfolio commands: `help`, `about`, `experience`,
`skills`, `research`, `projects`, `github`, `education`, `certifications`,
`contact`, `date`, and `clear`. It never executes shell or operating-system
commands.

## Editing portfolio content

Update the centralized content in `src/data/portfolio.js`. Keep role dates,
credentials, project claims, and achievements aligned with verified source
material. Project cards link to public repositories where available; no
unverified live demos or project-specific architecture diagrams are shown.
Expandable project details
and workflow visuals summarize the available project descriptions; they are
not screenshots or performance claims. The driver-fatigue entry has no public
repository link because one was not provided.

The research section lists technical interests, not completed research or
publications.

The architecture explorer presents conceptual reference patterns, not claims
about a named project’s production deployment.

## Contact form

Without `VITE_FORMSPREE_ENDPOINT`, the form validates its fields and opens a
prefilled email in the visitor’s email application. To enable Formspree later,
copy `.env.example` to `.env`, set the public endpoint, and restart the dev
server. Never place private credentials in client-side `VITE_` variables.

## GitHub data and resume

- GitHub profile and public repositories are loaded from the unauthenticated
  GitHub API. API failures and rate limits display a direct profile link.
- Contribution statistics are omitted because the public API request used here
  does not provide verified contribution totals.
- The resume is served from `public/resume.pdf` for preview and download.

## Run and verify

```powershell
npm install
npm run dev
npm run build
```

Review changes before committing; do not deploy without approval.
