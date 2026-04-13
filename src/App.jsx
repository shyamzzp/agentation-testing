import { useEffect, useState } from 'react'
import { Agentation } from 'agentation'
import './App.css'

const webhookUrl =
  import.meta.env.VITE_AGENTATION_WEBHOOK_URL ||
  'http://localhost:4000/webhooks/agentation'

const syncEndpoint = import.meta.env.VITE_AGENTATION_SYNC_ENDPOINT || undefined
const customInputEndpoint =
  import.meta.env.VITE_CUSTOM_INPUT_ENDPOINT || '/custom-input'

function App() {
  const [customInput, setCustomInput] = useState('')
  const [entries, setEntries] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoadingEntries, setIsLoadingEntries] = useState(true)
  const [status, setStatus] = useState('')

  const loadCustomEntries = async () => {
    try {
      setIsLoadingEntries(true)
      const response = await fetch(customInputEndpoint)
      if (!response.ok) {
        throw new Error('failed to fetch custom input entries')
      }

      const payload = await response.json()
      setEntries(Array.isArray(payload.entries) ? payload.entries : [])
    } catch (error) {
      console.error('Unable to load custom input entries', error)
      setStatus('Unable to load latest entries from the server.')
    } finally {
      setIsLoadingEntries(false)
    }
  }

  useEffect(() => {
    loadCustomEntries()
  }, [])

  const handleCustomSubmit = async (event) => {
    event.preventDefault()
    const message = customInput.trim()
    if (!message) {
      setStatus('Enter a message before submitting.')
      return
    }

    try {
      setIsSubmitting(true)
      setStatus('')
      const response = await fetch(customInputEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          source:
            typeof window !== 'undefined' ? window.location.host : 'unknown',
        }),
      })

      if (!response.ok) {
        throw new Error('failed to post custom input')
      }

      setCustomInput('')
      setStatus('Input received by local server.')
      await loadCustomEntries()
    } catch (error) {
      console.error('Unable to send custom input', error)
      setStatus('Failed to send input to server.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Agentation Local Testbed</p>
        <h1>Visual feedback with separate app and webhook ports</h1>
        <p className="intro">
          Start the app and webhook server, click the Agentation button on the
          bottom-right, and annotate anything on this page.
        </p>
        <div className="meta">
          <span>Webhook: {webhookUrl}</span>
          <span>
            Agent Sync: {syncEndpoint ?? 'disabled (set VITE_AGENTATION_SYNC_ENDPOINT)'}
          </span>
          <span>Custom Input: {customInputEndpoint}</span>
        </div>
      </section>

      <section className="grid">
        <article className="card listener-card">
          <h2>Custom Input Listener</h2>
          <p>
            Type custom text here. This form sends it to the local server, so it can
            listen to input coming from this browser app.
          </p>
          <form className="listener-form" onSubmit={handleCustomSubmit}>
            <input
              type="text"
              value={customInput}
              onChange={(event) => setCustomInput(event.target.value)}
              placeholder="Enter custom input"
              aria-label="Custom input"
            />
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send to server'}
            </button>
          </form>
          {status ? <p className="listener-status">{status}</p> : null}
          <div className="listener-feed">
            <h3>Latest Entries</h3>
            {isLoadingEntries ? <p>Loading...</p> : null}
            {!isLoadingEntries && entries.length === 0 ? (
              <p>No input submitted yet.</p>
            ) : null}
            {!isLoadingEntries && entries.length > 0 ? (
              <ul>
                {entries.slice(0, 5).map((entry) => (
                  <li key={entry.id}>
                    <strong>{entry.message}</strong>
                    <span>{new Date(entry.receivedAt).toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </article>

        <article className="card">
          <h2>Checkout Flow</h2>
          <p>Annotate buttons, spacing, or microcopy in this block.</p>
          <button type="button">Pay now</button>
          <button type="button" className="secondary">
            Save cart
          </button>
        </article>
        <article className="card">
          <h2>Profile Panel</h2>
          <p>
            Select text or drag across this area to test multi-select and area
            annotations.
          </p>
          <ul>
            <li>Display Name: Shyam</li>
            <li>Plan: Team</li>
            <li>Status: Active</li>
          </ul>
        </article>
        <article className="card">
          <h2>Notification Preferences</h2>
          <p>Toggle these controls and annotate their state and labels.</p>
          <label>
            <input type="checkbox" defaultChecked />
            Email alerts
          </label>
          <label>
            <input type="checkbox" />
            SMS updates
          </label>
          <label>
            <input type="checkbox" defaultChecked />
            Weekly summary
          </label>
        </article>
        <article className="card">
          <h2>Useful Links</h2>
          <p>Use these docs while testing the captured metadata.</p>
          <a href="https://www.agentation.com/install" target="_blank" rel="noreferrer">
            Agentation install docs
          </a>
          <a href="https://www.agentation.com/webhooks" target="_blank" rel="noreferrer">
            Agentation webhook docs
          </a>
        </article>
      </section>

      <Agentation
        webhookUrl={webhookUrl}
        endpoint={syncEndpoint}
        onAnnotationAdd={(annotation) => {
          console.log('Agentation annotation added', annotation)
        }}
        onSubmit={(output, annotations) => {
          console.log('Agentation submit', { output, count: annotations.length })
        }}
      />
    </main>
  )
}

export default App
