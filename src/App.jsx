import { Agentation } from 'agentation'
import './App.css'

const webhookUrl =
  import.meta.env.VITE_AGENTATION_WEBHOOK_URL ||
  'http://localhost:3001/webhooks/agentation'

const syncEndpoint = import.meta.env.VITE_AGENTATION_SYNC_ENDPOINT || undefined

function App() {
  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Agentation Local Testbed</p>
        <h1>Visual feedback wired to localhost:3001</h1>
        <p className="intro">
          Start the app and webhook server, click the Agentation button on the
          bottom-right, and annotate anything on this page.
        </p>
        <div className="meta">
          <span>Webhook: {webhookUrl}</span>
          <span>
            Agent Sync: {syncEndpoint ?? 'disabled (set VITE_AGENTATION_SYNC_ENDPOINT)'}
          </span>
        </div>
      </section>

      <section className="grid">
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
