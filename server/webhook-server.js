import express from 'express'
import cors from 'cors'

const app = express()
const port = Number(process.env.PORT || 4000)

app.use(cors())
app.use(express.json({ limit: '2mb' }))

const events = []
const customInputs = []

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'agentation-webhook', port })
})

app.post('/webhooks/agentation', (req, res) => {
  const event = {
    receivedAt: new Date().toISOString(),
    body: req.body,
  }

  events.unshift(event)

  if (events.length > 50) {
    events.length = 50
  }

  const type = req.body?.type || req.body?.event || 'unknown'
  console.log(`[agentation webhook] ${event.receivedAt} type=${type}`)
  console.log(JSON.stringify(req.body, null, 2))

  res.status(200).json({ ok: true })
})

app.get('/webhooks/agentation/events', (_req, res) => {
  res.json({ count: events.length, events })
})

app.post('/custom-input', (req, res) => {
  const message = req.body?.message

  if (typeof message !== 'string' || message.trim().length === 0) {
    res.status(400).json({ ok: false, error: 'message is required' })
    return
  }

  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    receivedAt: new Date().toISOString(),
    message: message.trim(),
    source: req.body?.source || 'unknown',
  }

  customInputs.unshift(entry)

  if (customInputs.length > 50) {
    customInputs.length = 50
  }

  console.log(`[custom input] ${entry.receivedAt} source=${entry.source}`)
  console.log(entry.message)

  res.status(200).json({ ok: true, entry })
})

app.get('/custom-input', (_req, res) => {
  res.json({ count: customInputs.length, entries: customInputs })
})

app.listen(port, () => {
  console.log(`Agentation webhook server listening on http://localhost:${port}`)
  console.log('POST events to /webhooks/agentation')
  console.log('GET latest events from /webhooks/agentation/events')
  console.log('POST custom text to /custom-input')
  console.log('GET latest custom text from /custom-input')
})
