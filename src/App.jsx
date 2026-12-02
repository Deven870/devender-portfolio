import { useEffect, useState } from 'react'
import {
  About,
  Architecture,
  Contact,
  Education,
  Experience,
  Hero,
  OpenSource,
  Projects,
  Research,
  SiteFooter,
  Skills,
} from './components/monolith/PortfolioSections'
import {
  CommandPalette,
  Terminal,
} from './components/monolith/InteractiveFeatures'
import {
  BackToTop,
  ScrollProgress,
  SiteHeader,
} from './components/monolith/SiteChrome'
import './monolith.css'

const themeStorageKey = 'monolith-2.0-theme'

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey)
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch (error) {
    console.warn('Could not read the saved theme preference.', error)
  }

  return window.matchMedia?.('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme

    try {
      window.localStorage.setItem(themeStorageKey, theme)
    } catch (error) {
      console.warn('Could not save the theme preference.', error)
    }
  }, [theme])

  useEffect(() => {
    const onKeyDown = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen(true)
      } else if (event.key === 'Escape') {
        setPaletteOpen(false)
        setTerminalOpen(false)
      } else if (
        event.key === '`' &&
        !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) &&
        !document.activeElement?.isContentEditable
      ) {
        event.preventDefault()
        setTerminalOpen(open => !open)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12 },
    )

    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="monolith" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollProgress />
      <SiteHeader
        theme={theme}
        onToggleTheme={() =>
          setTheme(currentTheme => (currentTheme === 'dark' ? 'light' : 'dark'))
        }
        onOpenPalette={() => setPaletteOpen(true)}
      />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <Architecture />
        <OpenSource />
        <Education />
        <Contact />
      </main>
      <SiteFooter onOpenTerminal={() => setTerminalOpen(true)} />
      <BackToTop />
      <button
        className="command-hint"
        type="button"
        onClick={() => setPaletteOpen(true)}
        aria-label="Open command palette. Press Control K or Command K."
      >
        COMMAND <kbd>Ctrl</kbd> + <kbd>⌘ K</kbd>
      </button>
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <Terminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </div>
  )
}

export default App
