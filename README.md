# shyamzzp Agentation Localserver Test (Split Ports)

This repository is initialized to test **Agentation** with separate frontend and webhook ports.

## What is set up

- React + Vite app with `agentation` installed (`devDependency`)
- `<Agentation />` mounted in `src/App.jsx`
- Webhook target configured to `http://localhost:4000/webhooks/agentation`
- Local Express webhook server in `server/webhook-server.js` (default port `4000`)
- Endpoint to inspect received events: `GET /webhooks/agentation/events`
- Custom input listener endpoint: `POST /custom-input` and `GET /custom-input`
- Vite proxy routes (`/custom-input`, `/webhooks`, `/health`) forwarded to `http://localhost:4000`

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

- `VITE_AGENTATION_WEBHOOK_URL=http://localhost:4000/webhooks/agentation`
- `VITE_AGENTATION_SYNC_ENDPOINT` is optional
- `VITE_CUSTOM_INPUT_ENDPOINT` is optional (defaults to `/custom-input` via Vite proxy)
- `PORT` for webhook server is optional (defaults to `4000`)

## How to test Agentation with split ports

1. Start the project: `npm run dev:all`
2. Open the Vite app URL (usually `http://localhost:5173`)
3. Click the Agentation floating button at bottom-right
4. Add one or more annotations on page elements
5. Use Agentation submit/send action in the toolbar
6. Verify webhook logs in the `dev:webhook` terminal
7. Confirm payloads were captured at `http://localhost:4000/webhooks/agentation/events`
8. Enter text in the **Custom Input Listener** card on `http://localhost:5173`
9. Confirm input appears in the in-page latest entries list and at `http://localhost:4000/custom-input`

## Useful references

- Agentation features: https://www.agentation.com/features
- Agentation install: https://www.agentation.com/install
- Agentation webhooks: https://www.agentation.com/webhooks
