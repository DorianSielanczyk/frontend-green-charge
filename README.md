# GreenCharge – Frontend

React dashboard for UK EV charging: daily energy mix, the cleanest 1–6 h charging window, and charger reservations. Data comes from the [GreenCharge API](https://github.com/DorianSielanczyk/backend-green-charge).

## Tech Stack

React 19 · TypeScript · Vite · TanStack Query · React Router · Recharts · i18next · Vitest + React Testing Library

## Getting Started

Requires Node.js 22 and a running backend.

```bash
git clone https://github.com/DorianSielanczyk/frontend-green-charge.git
cd frontend-green-charge
cp .env.example .env.local   # VITE_API_URL=http://localhost:5072
npm ci
npm run dev
npm run test:run
```

> `VITE_API_URL` is set at build time. On hosting, add a rewrite `/*` → `/index.html`.

## How to Use

The app generates a random GUID on the first visit, keeps it in Local Storage
under the key `userId`, and sends it as the `X-User-Id` header on every
reservation request.

To act as a different user, change that value: open DevTools (F12) →
**Application** → **Local Storage**.

Use the same value in Swagger to see the same reservations.

⚠️ This is identification, not authentication: the server trusts whatever value
it receives. A deliberate shortcut, since the task did not require accounts.
## Swagger

🔗 [Swagger](https://backend-green-charge.onrender.com/swagger/index.html) (intentionally enabled in production)

## Live Application

🌐 [App](https://frontend-green-charge.onrender.com/energy-mix) 
