# Food Delivery — Frontend

Course project for "Software Documentation and Design Patterns" at Lviv Polytechnic National University (project 8, food delivery service).

| Repository | Contents |
| --- | --- |
| [prog-1](https://github.com/VitaliiDTS/prog-1) | NestJS REST API, database and the full setup guide |
| **prog-1-front** (this one) | Next.js web app |

## Tech stack

- Next.js 16.5 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS 4
- ESLint with `eslint-config-next`

## Getting started

Start the backend first, following the README in [prog-1](https://github.com/VitaliiDTS/prog-1). Then:

```bash
git clone https://github.com/VitaliiDTS/prog-1-front.git
cd prog-1-front
nvm use
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>. The status line at the bottom of the page says "API is up" when the frontend can reach the backend.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3000 |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generates route types and runs the TypeScript check |
| `npm run build` | Production build |
| `npm start` | Serves the production build |

CI runs lint, typecheck and build (`.github/workflows/ci.yml`).

## Structure

```text
src/
├─ app/          routes (App Router)
├─ components/   shared UI components
└─ lib/          API client and configuration
```

Planned areas: customer (`/`, `/restaurants/[id]`, `/cart`, `/orders`, `/account`), restaurant (`/restaurant`), courier (`/courier`) and admin (`/admin`).
