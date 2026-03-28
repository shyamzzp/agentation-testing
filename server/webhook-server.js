import express from 'express'
import cors from 'cors'

const app = express()
const port = Number(process.env.PORT || 3001)

app.use(cors())
app.use(express.json({ limit: '2mb' }))

const events = []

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

app.listen(port, () => {
  console.log(`Agentation webhook server listening on http://localhost:${port}`)
  console.log('POST events to /webhooks/agentation')
  console.log('GET latest events from /webhooks/agentation/events')
})
