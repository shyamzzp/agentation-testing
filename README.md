# shyamzzp Agentation Localserver Test (3001)

This repository is initialized to test **Agentation** with a local webhook receiver on port `3001`.

## What is set up

- React + Vite app with `agentation` installed (`devDependency`)
- `<Agentation />` mounted in `src/App.jsx`
- Webhook target configured to `http://localhost:3001/webhooks/agentation`
- Local Express webhook server in `server/webhook-server.js`
- Endpoint to inspect received events: `GET /webhooks/agentation/events`

## Prerequisites

- Node.js 18+
- npm

## Install

```bash
npm install
```

## Run

Run app + webhook server together:

```bash
npm run dev:all
```

Or run separately:

```bash
npm run dev
npm run dev:webhook
```

## Environment variables

Copy `.env.example` to `.env` and adjust if needed.

```bash
cp .env.example .env
```

Default values:

- `VITE_AGENTATION_WEBHOOK_URL=http://localhost:3001/webhooks/agentation`
- `VITE_AGENTATION_SYNC_ENDPOINT` is optional

## How to test Agentation with localserver 3001

1. Start the project: `npm run dev:all`
2. Open the Vite app URL (usually `http://localhost:5173`)
3. Click the Agentation floating button at bottom-right
4. Add one or more annotations on page elements
5. Use Agentation submit/send action in the toolbar
6. Verify webhook logs in the `dev:webhook` terminal
7. Confirm payloads were captured at `http://localhost:3001/webhooks/agentation/events`

## Useful references

- Agentation features: https://www.agentation.com/features
- Agentation install: https://www.agentation.com/install
- Agentation webhooks: https://www.agentation.com/webhooks
