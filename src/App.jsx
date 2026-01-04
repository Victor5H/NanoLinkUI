import { useState } from 'react'
import './App.css'

function App() {
  const [longUrl, setLongUrl] = useState('')
  const [shortUrl, setShortUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  // Update this with your actual API endpoint
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setShortUrl('')
    setCopied(false)

    if (!longUrl.trim()) {
      setError('Please enter a valid URL')
      return
    }

    // Basic URL validation
    try {
      new URL(longUrl)
    } catch {
      setError('Please enter a valid URL (e.g., https://example.com)')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_BASE_URL}/getNano`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: longUrl.trim() }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`Failed to generate short URL: ${response.status} ${response.statusText}`)
      }

      // Get response as text first to handle different formats
      const responseText = await response.text()
      
      // Try to parse as JSON
      let shortUrlResult = ''
      try {
        const data = JSON.parse(responseText)
        shortUrlResult = data.nanoLink || data['Nano-Link'] || data.shortUrl || data.short_url || data.url || data
      } catch (parseError) {
        // If not JSON, treat the entire response as the short URL
        shortUrlResult = responseText.trim()
      }

      if (!shortUrlResult) {
        throw new Error('No short URL received from server')
      }

      setShortUrl(shortUrlResult)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    if (!shortUrl) return

    try {
      await navigator.clipboard.writeText(shortUrl)
      setCopied(true)
      setLongUrl('') // Clear the input box
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      setError('Failed to copy to clipboard')
    }
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">
            <span className="title-icon">🔗</span>
            NanoLink
          </h1>
          <p className="subtitle">Shorten your URLs instantly</p>
        </header>

        <main className="main-content">
          <form onSubmit={handleSubmit} className="url-form">
            <div className="input-group">
              <input
                type="url"
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
                placeholder="Enter your long URL here..."
                className="url-input"
                disabled={loading}
              />
              <button
                type="submit"
                className="submit-btn"
                disabled={loading || !longUrl.trim()}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Shortening...
                  </>
                ) : (
                  'Shorten'
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          {shortUrl && (
            <div className="result-card">
              <div className="result-header">
                <span className="success-icon">✅</span>
                <span>Your short URL is ready!</span>
              </div>
              <div className="result-content">
                <input
                  type="text"
                  value={shortUrl}
                  readOnly
                  className="short-url-input"
                />
                <button
                  onClick={handleCopy}
                  className="copy-btn"
                  aria-label="Copy to clipboard"
                >
                  {copied ? (
                    <>
                      <span className="check-icon">✓</span>
                      Copied!
                    </>
                  ) : (
                    <>
                      <span className="copy-icon">📋</span>
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </main>

        <footer className="footer">
          <p>Powered by NanoLink Microservices</p>
        </footer>
      </div>
    </div>
  )
}

export default App
