import { useMemo, useState } from 'react'
import {
  certifications,
  education,
  experiences,
  profile,
  projects,
  researchAreas,
  skillGroups,
} from '../../data/portfolio'
import {
  ArchitectureExplorer,
  GitHubPanel,
  SectionHeading,
} from './InteractiveFeatures'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="eyebrow hero-kicker">
              DEVENDER / SOFTWARE ENGINEERING × AI / ML
            </div>
            <h1 id="hero-title">
              BUILDING INTELLIGENT
              <br />
              SYSTEMS THAT SOLVE
              <br />
              <span>REAL-WORLD PROBLEMS.</span>
            </h1>
            <p className="hero-lede">
              I build intelligent applications, scalable web platforms, and
              AI-powered solutions. My interests span full-stack engineering,
              machine learning, financial analytics, and data-driven systems.
            </p>
            <p className="hero-role">
              SOFTWARE ENGINEER <span aria-hidden="true">/</span> AI/ML ENGINEER
              <span aria-hidden="true"> /</span> FULL-STACK DEVELOPER
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#projects">
                VIEW PROJECTS <span aria-hidden="true">↘</span>
              </a>
              <a className="button-secondary" href="#contact">
                CONTACT ME <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button-secondary"
                href="/resume.pdf"
                download="Devender-Resume.pdf"
              >
                DOWNLOAD RESUME <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button-secondary"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                PREVIEW RESUME <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-socials" aria-label="Professional profiles">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GITHUB ↗
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LINKEDIN ↗
              </a>
            </div>
          </div>
          <aside className="hero-side">
            <span className="hero-side-label">CURRENT FOCUS</span>
            <p>
              Full-Stack Software Engineer
              <br />
              AI / ML Engineer
            </p>
            <div className="hero-availability">
              <span className="status-dot" />
              OPEN TO MEANINGFUL ENGINEERING WORK
            </div>
          </aside>
        </div>
        <div className="hero-meta">
          <span>
            BASED IN <strong>{profile.location}</strong>
          </span>
          <span>
            FOCUS <strong>BACKEND · AI · SYSTEMS</strong>
          </span>
          <span>
            PORTFOLIO <strong>MONOLITH 2.0</strong>
          </span>
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="THE ENGINEER"
          title="Built on curiosity. Driven by systems."
          description="A practical engineering mindset: understand the problem, design the system, ship the solution, and improve what matters."
        />
        <div className="about-grid reveal">
          <div className="about-index">01 — PROFILE / OVERVIEW</div>
          <div>
            <p className="about-copy">
              I’m a Computer Science and Engineering professional focused on
              AI/ML, with hands-on experience building backend services,
              dashboards, web applications, and machine-learning workflows. I
              enjoy transforming complex problems into practical software:
              understand the constraints, design the system, deliver a
              maintainable solution, and improve it through feedback. My toolkit
              spans .NET/C#, React, Node.js, TypeScript, and applied AI/ML.
            </p>
            <div className="about-focus">
              <div>
                <strong>APPLICATIONS</strong>
                <span>Full-stack product development</span>
              </div>
              <div>
                <strong>SERVICES</strong>
                <span>Backend systems and API design</span>
              </div>
              <div>
                <strong>INTELLIGENCE</strong>
                <span>Applied AI and machine learning</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow="CAREER TIMELINE"
          title="Experience in the field."
          description="Work spanning applied AI/ML, full-stack development, backend systems, and software delivery."
        />
        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-item reveal" key={item.company}>
              <div className="experience-date">
                0{index + 1} / {item.period}
              </div>
              <div className="experience-main">
                <h3>{item.role}</h3>
                <div className="experience-company">{item.company}</div>
                <p>{item.summary}</p>
              </div>
              <div className="experience-tags" aria-label="Technologies">
                {item.tags.map(tag => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('ALL')
  const categories = useMemo(
    () => ['ALL', ...new Set(projects.map(project => project.category))],
    [],
  )
  const visibleProjects =
    activeCategory === 'ALL'
      ? projects
      : projects.filter(project => project.category === activeCategory)

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="SELECTED WORK"
          title="Problems worth solving."
          description="Projects across computer vision, machine learning, time-series forecasting, and predictive analytics. Open each repository for implementation details."
        />
        <div className="project-toolbar" aria-label="Filter projects">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-chip ${activeCategory === category ? 'active' : ''}`}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="project-grid" aria-live="polite">
          {visibleProjects.map(project => (
            <article className="project-card" key={project.number}>
              <div
                className={`project-visual project-visual-${project.number}`}
                aria-hidden="true"
              >
                <div className="project-visual-heading">
                  <span>{project.visualLabel}</span>
                  <span>WORKFLOW SKETCH</span>
                </div>
                <div className="project-visual-flow">
                  {project.visualSteps.map(step => (
                    <span className="project-visual-node" key={step}>
                      {step}
                    </span>
                  ))}
                </div>
                <span className="project-visual-index">{project.number}</span>
              </div>
              <div className="project-top">
                <span>CASE {project.number}</span>
                <span>{project.category}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <details className="project-details">
                <summary>
                  EXPLORE PROJECT DETAILS <span aria-hidden="true">+</span>
                </summary>
                <p>{project.details.overview}</p>
                <ul>
                  {project.details.highlights.map(highlight => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </details>
              <div className="project-footer">
                <div className="project-tags" aria-label="Technology stack">
                  {project.stack.map(item => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                {project.url ? (
                  <a
                    className="project-link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source on GitHub`}
                  >
                    SOURCE ↗
                  </a>
                ) : (
                  <span className="project-link project-link-unavailable">
                    NO PUBLIC REPOSITORY
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="TECHNICAL ARSENAL"
          title="The tools behind the work."
          description="A working toolkit across application engineering, data, machine learning, and deployment."
        />
        <div className="skills-layout reveal">
          <p className="skills-intro">
            I choose technologies around the constraints of the problem:
            performance, maintainability, data shape, deployment, and the people
            who will use the system.
          </p>
          <div className="skill-groups">
            {skillGroups.map(group => (
              <div className="skill-group" key={group.name}>
                <h3>{group.name}</h3>
                <div className="skill-list">
                  {group.items.map(item => (
                    <span className="skill-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Research() {
  return (
    <section className="section" id="research">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="RESEARCH & INNOVATION"
          title="Questions worth exploring."
          description="Technical interests shaping the problems I study and the systems I want to build. These are areas of exploration, not claims of published or completed research."
        />
        <div className="research-grid">
          {researchAreas.map((area, index) => (
            <article className="research-card reveal" key={area.title}>
              <span className="research-index">0{index + 1}</span>
              <span className="research-tag">{area.tag}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Architecture() {
  return (
    <section className="section" id="architecture">
      <div className="container">
        <SectionHeading
          index="06"
          eyebrow="ENGINEERING LAB"
          title="Think in systems."
          description="Explore conceptual application, service, data, AI/ML, and delivery layers. These are reference patterns—not claims about a specific project deployment."
        />
        <ArchitectureExplorer />
      </div>
    </section>
  )
}

export function OpenSource() {
  return (
    <section className="section" id="github">
      <div className="container">
        <SectionHeading
          index="07"
          eyebrow="OPEN SOURCE"
          title="Code in the open."
          description="Public profile and repository details are fetched from GitHub’s unauthenticated API. Contribution statistics are not included because they are not available through this public endpoint."
        />
        <GitHubPanel />
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading
          index="08"
          eyebrow="FOUNDATIONS"
          title="Learning never ships finished."
          description="Formal education, technical certifications, and experiences beyond the screen."
        />
        <div className="education-grid">
          {education.map(item => (
            <article className="education-card reveal" key={item.title}>
              <span className="date">{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.institution}</p>
            </article>
          ))}
          {certifications.map(item => (
            <article className="education-card reveal" key={item.title}>
              <span className="date">
                {item.issued ? `ISSUED ${item.issued}` : 'CERTIFICATION'}
              </span>
              <h3>{item.title}</h3>
              <p>{item.issuer}</p>
              {item.issuer.startsWith('IBM') && (
                <a
                  className="text-link credential-link"
                  href={profile.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  VIEW CREDENTIALS ↗
                </a>
              )}
            </article>
          ))}
        </div>
        <div className="sport-strip reveal">
          <strong>National-level U-19 representation</strong>
          <span>BASKETBALL / BADMINTON</span>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [submitState, setSubmitState] = useState({ type: '', message: '' })
  const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim()

  const handleSubmit = async event => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()

    if (!name || !email || !message) {
      setSubmitState({
        type: 'error',
        message: 'Please complete each field before continuing.',
      })
      return
    }

    if (!formEndpoint) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`,
      )
      setSubmitState({
        type: 'notice',
        message:
          'No form service is configured yet. Opening your email application to send this message.',
      })
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }

    setSubmitState({ type: 'sending', message: 'Sending your message…' })

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })

      if (!response.ok) {
        throw new Error(`Contact provider returned HTTP ${response.status}.`)
      }

      if (response.headers.get('content-type')?.includes('application/json')) {
        const result = await response.json()
        if (result.ok === false) {
          throw new Error('Contact provider rejected the submission.')
        }
      }

      form.reset()
      setSubmitState({
        type: 'success',
        message: 'Message sent. Thank you for getting in touch.',
      })
    } catch (error) {
      console.error('Contact form submission failed.', error)
      setSubmitState({
        type: 'error',
        message:
          'The message could not be sent. Please use the direct email link instead.',
      })
    }
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-copy reveal">
            <span className="eyebrow">09 / CONTACT</span>
            <h2>Have a good problem? Let’s build.</h2>
            <p>
              For engineering opportunities, collaboration, or a thoughtful
              technical conversation, reach out directly.
            </p>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LINKEDIN ↗
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GITHUB ↗
              </a>
            </div>
          </div>

          <form
            className="contact-form reveal"
            onSubmit={handleSubmit}
            aria-busy={submitState.type === 'sending'}
          >
            <div className="form-field">
              <label htmlFor="contact-name">YOUR NAME</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength="80"
                placeholder="Name"
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">EMAIL ADDRESS</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength="120"
                placeholder="you@example.com"
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength="10"
                maxLength="2000"
                rows="5"
                placeholder="Tell me what you’re working on…"
              />
            </div>
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                name="_gotcha"
                type="text"
                tabIndex="-1"
                autoComplete="off"
              />
            </div>
            <button
              className="button-primary"
              type="submit"
              disabled={submitState.type === 'sending'}
            >
              {submitState.type === 'sending'
                ? 'SENDING…'
                : formEndpoint
                  ? 'SEND MESSAGE'
                  : 'PREPARE EMAIL'}
              <span aria-hidden="true">↗</span>
            </button>
            <p
              className={`form-note ${submitState.type ? `form-note-${submitState.type}` : ''}`}
              role="status"
              aria-live="polite"
            >
              {submitState.message ||
                (formEndpoint
                  ? 'Messages are sent through the configured Formspree endpoint.'
                  : 'Formspree is not configured yet; submitting opens your email application.')}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter({ onOpenTerminal }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} DEVENDER / MONOLITH 2.0</span>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GITHUB
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LINKEDIN
          </a>
          <button
            className="footer-terminal"
            type="button"
            onClick={onOpenTerminal}
          >
            OPEN TERMINAL `
          </button>
        </div>
      </div>
    </footer>
  )
}
