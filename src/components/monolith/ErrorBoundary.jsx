import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Portfolio rendering failed.', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-fallback" role="alert">
          <span className="eyebrow">MONOLITH / RECOVERY</span>
          <h1>This page could not be displayed.</h1>
          <p>Reload the page to try again.</p>
          <button
            className="button-primary"
            type="button"
            onClick={() => window.location.reload()}
          >
            RELOAD PAGE
          </button>
        </main>
      )
    }

    return this.props.children
  }
}
