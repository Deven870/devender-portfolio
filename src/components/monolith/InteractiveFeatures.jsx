import { useEffect, useMemo, useRef, useState } from 'react'
import {
  architectureLayers,
  certifications,
  commands,
  education,
  experiences,
  profile,
  projects,
  researchAreas,
  skillGroups,
  terminalCommands,
} from '../../data/portfolio'

export function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="section-heading reveal">
      <div>
        <span className="eyebrow">
          {index} / {eyebrow}
        </span>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  )
}

export function ArchitectureExplorer() {
  const [activeId, setActiveId] = useState(architectureLayers[0].id)
  const activeLayer =
    architectureLayers.find(layer => layer.id === activeId) ??
    architectureLayers[0]

  const handleTabKeyDown = (event, currentIndex) => {
    let nextIndex
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % architectureLayers.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex =
        (currentIndex - 1 + architectureLayers.length) %
        architectureLayers.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = architectureLayers.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextLayer = architectureLayers[nextIndex]
    setActiveId(nextLayer.id)
    document.getElementById(`architecture-tab-${nextLayer.id}`)?.focus()
  }

  return (
    <div className="architecture reveal">
      <div className="arch-tabs" role="tablist" aria-label="Architecture layers">
        {architectureLayers.map((layer, index) => (
          <button
            key={layer.id}
            id={`architecture-tab-${layer.id}`}
            type="button"
            role="tab"
            aria-selected={activeId === layer.id}
            aria-controls="architecture-panel"
            className={`arch-tab ${activeId === layer.id ? 'active' : ''}`}
            tabIndex={activeId === layer.id ? 0 : -1}
            onClick={() => setActiveId(layer.id)}
            onKeyDown={event => handleTabKeyDown(event, index)}
          >
            {layer.label}
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div
        id="architecture-panel"
        className="arch-content"
        role="tabpanel"
        aria-labelledby={`architecture-tab-${activeLayer.id}`}
      >
        <span className="eyebrow">REFERENCE MAP / {activeLayer.id}</span>
        <h3>{activeLayer.title}</h3>
        <p>{activeLayer.description}</p>
        <div className="arch-flow" aria-label="Conceptual workflow">
          {activeLayer.flow.map((node, index) => (
            <span className="arch-flow-item" key={node}>
              <span className="arch-node">{node}</span>
              {index < activeLayer.flow.length - 1 && (
                <span className="arch-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

async function requestGitHubJson(url, signal) {
  const response = await fetch(url, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  })

  if (!response.ok) {
    const error = new Error(`GitHub returned HTTP ${response.status}.`)
    error.rateLimited =
      (response.status === 403 || response.status === 429) &&
      response.headers.get('x-ratelimit-remaining') === '0'
    throw error
  }

  return response.json()
}

const excludedRepositoryNames = new Set([
  'gaps',
  'employee-salary-prediction',
])

function isPortfolioRepository(repo) {
  const normalizedName = repo.name.trim().toLowerCase().replace(/[\s_]+/g, '-')
  return !repo.fork && !excludedRepositoryNames.has(normalizedName)
}

function getGitHubErrorMessage(error) {
  if (error.rateLimited) {
    return 'GitHub’s public API rate limit has been reached. Use the profile link to browse repositories.'
  }
  return 'GitHub data is temporarily unavailable. Use the profile link to browse repositories.'
}

export function GitHubPanel() {
  const [githubProfile, setGithubProfile] = useState({
    status: 'loading',
    data: null,
    message: '',
  })
  const [githubRepos, setGithubRepos] = useState({
    status: 'loading',
    data: [],
    message: '',
  })

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    requestGitHubJson(
      'https://api.github.com/users/Deven870',
      controller.signal,
    )
      .then(data => {
        if (active) {
          setGithubProfile({ status: 'ready', data, message: '' })
        }
      })
      .catch(error => {
        if (!active || error.name === 'AbortError') return
        setGithubProfile({
          status: 'error',
          data: null,
          message: getGitHubErrorMessage(error),
        })
      })

    requestGitHubJson(
      'https://api.github.com/users/Deven870/repos?sort=updated&per_page=100',
      controller.signal,
    )
      .then(data => {
        if (!active) return
        const recentRepos = data
          .filter(isPortfolioRepository)
          .sort(
            (left, right) =>
              new Date(right.updated_at).getTime() -
              new Date(left.updated_at).getTime(),
          )
          .slice(0, 4)
        setGithubRepos({ status: 'ready', data: recentRepos, message: '' })
      })
      .catch(error => {
        if (!active || error.name === 'AbortError') return
        setGithubRepos({
          status: 'error',
          data: [],
          message: getGitHubErrorMessage(error),
        })
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [])

  const contributorLabel = githubProfile.data?.followers === 1 ? 'follower' : 'followers'

  return (
    <div className="github-panel reveal">
      <div className="github-panel-head">
        <div>
          <span className="eyebrow">LIVE / PUBLIC GITHUB DATA</span>
          <h3>Code in the open</h3>
        </div>
        <a
          className="text-link"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          VIEW PROFILE ↗
        </a>
      </div>

      {githubProfile.status === 'loading' && (
        <p className="muted" role="status">
          Loading public GitHub profile…
        </p>
      )}
      {githubProfile.status === 'error' && (
        <p className="muted" role="status">
          {githubProfile.message}
        </p>
      )}
      {githubProfile.data && (
        <div className="github-profile">
          <div>
            <strong>
              {githubProfile.data.name || githubProfile.data.login}
            </strong>
            {githubProfile.data.bio && <p>{githubProfile.data.bio}</p>}
            {githubProfile.data.location && (
              <span>{githubProfile.data.location}</span>
            )}
          </div>
          <div className="github-stats" aria-label="Public GitHub profile counts">
            <span>
              <strong>{githubProfile.data.public_repos}</strong> public repos
            </span>
            <span>
              <strong>{githubProfile.data.followers}</strong> {contributorLabel}
            </span>
          </div>
        </div>
      )}

      {githubRepos.status === 'loading' && (
        <p className="muted" role="status">
          Loading public repositories…
        </p>
      )}
      {githubRepos.status === 'error' && (
        <p className="muted" role="status">
          {githubRepos.message}
        </p>
      )}
      {githubRepos.status === 'ready' && githubRepos.data.length === 0 && (
        <p className="muted">No public repositories are available right now.</p>
      )}
      {githubRepos.status === 'ready' && githubRepos.data.length > 0 && (
        <div className="github-list">
          {githubRepos.data.map(repo => (
            <a
              className="github-repo"
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>{repo.name}</strong>
              <span>{repo.description || 'Public repository'}</span>
              <small>
                {repo.language || 'SOURCE'} · UPDATED{' '}
                {new Date(repo.updated_at).toLocaleDateString()}
              </small>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export function CommandPalette({ open, onClose, onOpenTerminal }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const filteredCommands = useMemo(
    () =>
      commands.filter(command =>
        `${command.label} ${command.hint}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    [query],
  )

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActiveIndex(0)
    requestAnimationFrame(() => inputRef.current?.focus())
  }, [open])

  useEffect(() => {
    setActiveIndex(index =>
      filteredCommands.length ? Math.min(index, filteredCommands.length - 1) : 0,
    )
  }, [filteredCommands.length])

  if (!open) return null

  const runCommand = command => {
    onClose()
    if (command.action === 'terminal') {
      onOpenTerminal()
      return
    }
    document.getElementById(command.target)?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  const handleKeyDown = event => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'ArrowDown' && filteredCommands.length) {
      event.preventDefault()
      setActiveIndex(index => (index + 1) % filteredCommands.length)
    } else if (event.key === 'ArrowUp' && filteredCommands.length) {
      event.preventDefault()
      setActiveIndex(
        index => (index - 1 + filteredCommands.length) % filteredCommands.length,
      )
    } else if (event.key === 'Enter' && filteredCommands[activeIndex]) {
      event.preventDefault()
      runCommand(filteredCommands[activeIndex])
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="command-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
      >
        <h2 id="command-palette-title" className="visually-hidden">
          Command palette
        </h2>
        <input
          ref={inputRef}
          className="command-search"
          role="combobox"
          value={query}
          onChange={event => {
            setQuery(event.target.value)
            setActiveIndex(0)
          }}
          onKeyDown={handleKeyDown}
          aria-label="Search navigation commands"
          aria-expanded="true"
          aria-haspopup="listbox"
          aria-controls="command-results"
          aria-activedescendant={
            filteredCommands[activeIndex]
              ? `command-option-${activeIndex}`
              : undefined
          }
          placeholder="Search sections and actions…"
        />
        <div
          id="command-results"
          className="command-results"
          role="listbox"
          aria-label="Available commands"
        >
          {filteredCommands.map((command, index) => (
            <button
              id={`command-option-${index}`}
              className={`command-result ${index === activeIndex ? 'active' : ''}`}
              key={command.label}
              type="button"
              role="option"
              aria-selected={index === activeIndex}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => runCommand(command)}
            >
              <span>
                {command.label}
                <small className="command-hint-text"> — {command.hint}</small>
              </span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
          {filteredCommands.length === 0 && (
            <p className="empty-state">No matching command.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export function Terminal({ open, onClose }) {
  const [lines, setLines] = useState([
    'MONOLITH SHELL 2.0',
    'Safe portfolio commands only. Type help to see the list.',
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(0)
  const inputRef = useRef(null)
  const outputRef = useRef(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [lines])

  if (!open) return null

  const execute = rawCommand => {
    const command = rawCommand.trim().toLowerCase()
    if (!command) return

    const commandOutput = {
      help: `Available commands: ${terminalCommands.join('  ')}`,
      about:
        'Devender — Full-Stack Software Engineer and AI/ML Engineer, building software systems and applied ML workflows.',
      experience: experiences
        .map(item => `${item.role} — ${item.company} (${item.period})`)
        .join('\n'),
      skills: skillGroups
        .map(group => `${group.name}: ${group.items.join(' · ')}`)
        .join('\n'),
      research: researchAreas
        .map(area => `${area.title} — ${area.tag}`)
        .join('\n'),
      projects: projects.map(project => project.title).join('\n'),
      github: `Opening ${profile.github}`,
      education: education
        .map(item => `${item.title} — ${item.institution} (${item.period})`)
        .join('\n'),
      certifications: certifications
        .map(item => `${item.title} — ${item.issuer}`)
        .join('\n'),
      contact: `Email: ${profile.email}`,
      date: new Date().toLocaleDateString(),
    }
    const output = Object.hasOwn(commandOutput, command)
      ? commandOutput[command]
      : undefined

    if (command === 'clear') {
      setLines([])
    } else if (output) {
      setLines(previous =>
        [
          ...previous,
          `visitor@monolith:~$ ${rawCommand}`,
          output,
        ].slice(-24),
      )
      if (command === 'github') {
        window.open(profile.github, '_blank', 'noopener,noreferrer')
      }
    } else {
      setLines(previous =>
        [
          ...previous,
          `visitor@monolith:~$ ${rawCommand}`,
          `command not found: ${command}. Type help to see available commands.`,
        ].slice(-24),
      )
    }

    setInput('')
  }

  const handleInputKeyDown = event => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!history.length) return
      const nextIndex = Math.max(historyIndex - 1, 0)
      setHistoryIndex(nextIndex)
      setInput(history[nextIndex])
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      const nextIndex = Math.min(historyIndex + 1, history.length)
      setHistoryIndex(nextIndex)
      setInput(history[nextIndex] || '')
    }
  }

  return (
    <div className="terminal" role="dialog" aria-modal="true" aria-label="Portfolio terminal">
      <div className="terminal-head">
        <span>MONOLITH / SAFE PORTFOLIO SHELL</span>
        <button type="button" onClick={onClose} aria-label="Close terminal">
          ×
        </button>
      </div>
      <div
        ref={outputRef}
        className="terminal-body"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((line, index) => (
          <div
            className={`terminal-line ${line.startsWith('visitor@') ? 'prompt' : ''}`}
            key={`${index}-${line}`}
          >
            {line}
          </div>
        ))}
      </div>
      <form
        className="terminal-input-row"
        onSubmit={event => {
          event.preventDefault()
          const command = input.trim()
          if (command) {
            setHistory(previous => [...previous, command])
            setHistoryIndex(history.length + 1)
            execute(command)
          }
        }}
      >
        <label htmlFor="terminal-command">visitor@monolith:~$</label>
        <input
          ref={inputRef}
          id="terminal-command"
          className="terminal-input"
          value={input}
          onChange={event => setInput(event.target.value)}
          onKeyDown={handleInputKeyDown}
          autoComplete="off"
          spellCheck="false"
          aria-label="Terminal command"
        />
      </form>
    </div>
  )
}
