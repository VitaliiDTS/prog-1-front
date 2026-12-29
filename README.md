# Food Delivery — Frontend

Course project for "Software Documentation and Design Patterns" at Lviv Polytechnic National University (project 8, food delivery service).

| Repository | Contents |
| --- | --- |
| [prog-1](https://github.com/VitaliiDTS/prog-1) | NestJS REST API, database and the full setup guide |
| **prog-1-front** (this one) | Next.js web app |

The live site: <https://web-production-c02e4af5.up.railway.app>. It runs on a Railway trial, so it may be switched off later.

## Tech stack

- Next.js 16.5 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS 4
- MapLibre GL with OpenFreeMap tiles for the delivery map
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

Open <http://localhost:3000>. If the page says "We can’t reach the restaurants right now", check that the backend is running.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Places that deliver now and those opening later, cuisine tiles, collections, sorting (fastest or A–Z), filters for delivery under 30 minutes and price, search by name |
| `/restaurants/[id]` | Opening hours, delivery time, fee and distance, minimum order, the rating, menu sections with dish weights and combo meals with their discount, and the reviews. A dish opens a dialog with its description, a quantity and a note for the kitchen |
| `/sign-in`, `/sign-up` | Sign in and sign up. Both keep a safe `next` path and send you back to where you were |
| `/cart` | The dishes you picked, quantity steppers, the delivery fee and the minimum order |
| `/checkout` | Where to, when, contact, payment and the order summary. Needs a signed-in customer |
| `/pay/return/[id]`, `/pay/return/plus` | Where the bank sends the customer back to. Asks the API to check the payment and goes on to the order or to the account |
| `/test-bank/[ref]` | The Leleka Test Bank page, used when the API has no monobank token: approve or decline the payment. No card numbers are ever asked for |
| `/account` | Points with their history, the way to the regular-customer discount, the Leleka Plus card, the profile (name and phone), favourite restaurants and every order you have placed, with "Repeat order" |
| `/admin` | Admin only: the orders board and the people list |
| `/admin/restaurants`, `/admin/restaurants/new` | Admin only: the list with opening hours and pausing, the form for a new restaurant |
| `/admin/restaurants/[id]`, `/admin/restaurants/[id]/edit` | Admin only: the menu with its sections, dishes and combo meals, the details of a restaurant |
| `/orders/[id]` | One order: how far it has got, what is in it and what it costs; pay for it or cancel it while the state allows. The map and the timeline follow the order live |
| `/photos` | The authors and licences of the photos |

## Your account

The heart on a restaurant card or on the restaurant page saves a favourite; the account page lists them and the orders you have placed. "Repeat order" reads the order, takes today's prices from the menu, leaves out what is no longer available, fills the cart and opens it.

The design notes for the whole project — use cases, architecture, the GoF patterns, the diagrams and the screenshots — live in the API repository, in [docs/](https://github.com/VitaliiDTS/prog-1/tree/main/docs).

## The admin panel

`/admin` is for the admin role only. The check happens on the server: the page asks the API who you are and answers 404 to everybody else, and every call behind it needs an admin token anyway. The board lists the newest orders and moves one on with the buttons the order's own state allows — accept, reject, start cooking, ready, give to a courier, delivered. The people list comes from `GET /users`.

`/admin/restaurants` pauses a restaurant or changes its hours, and adds a new one: its address comes from the same search customers use, so it has a real point on the map. A new restaurant stays paused until the admin takes orders. `/admin/restaurants/[id]` builds the menu: sections, dishes, and combo meals whose price is counted while you pick what goes inside. Restaurants and dishes can take a photo from the library of the site. A dish can be taken off the menu for a while or deleted. When something is still needed, for example a dish inside a combo, the API refuses and the form shows why.

## Reviews

A delivered order can be reviewed once, from its own page: 1–5 stars and a few words. The rating sits on the restaurant card and next to the opening hours, and the reviews are at the bottom of the restaurant page. Nothing is seeded, so a restaurant nobody has ordered from says "No reviews yet".

## Points and Leleka Plus

A delivered order gives 1 point for every 10 UAH of food, and a point is worth 1 UAH. The checkout shows a checkbox once there is something to spend; the server decides how many points actually fit on the order (at most 30% of it) and sends every price change back as a named line, so the summary can say "Regular customer −5%", "Leleka Plus delivery" or "78 points". Leleka Plus is paid for in the same way as an order.

## Paying by card

The checkout and the Leleka Plus button ask the API for a payment and send the browser to the page of the bank, so a card number is never typed on this site. Which bank it is depends on the API: monobank in test mode, or the built-in test bank; the [API README](https://github.com/VitaliiDTS/prog-1#card-payments) tells how to choose.

The bank sends the customer back to `/pay/return/...`. That address carries no result: the page asks the API, the API asks the bank, and the order page shows the answer. An order that is not paid for yet has a "Pay" button that opens the same payment again.

The API sends people back to its `WEB_ORIGIN`, so keep the web app on the address written there, `http://localhost:3000` by default.

## The delivery address

The pin in the header says where the courier is going. It starts at Lviv Polytechnic (Bandery St 12) and the dialog behind it searches Lviv addresses through the backend, which asks Nominatim. The chosen address is kept in a cookie called `leleka_address`, and every delivery time, fee and distance on the site is measured to it.

## The map

While an order is open, `/orders/[id]` draws the way from the restaurant to the address with MapLibre GL on OpenFreeMap tiles. The route comes from `GET /orders/:id/delivery`: it follows the streets when the API has a routing server and is a straight line when it does not. The map credits OSRM for a route by the streets, and once the courier sets off, a green marker walks along it from `/api/orders/[id]/courier`.

MapLibre runs its own web worker. Bundled by Turbopack the worker file ends up where the library does not look for it, so `postinstall` copies `maplibre-gl-worker.mjs` into `public/maplibre/` (ignored by git) and the map points the library at it.

## Live updates

The order page and the bell in the header listen to the API over server-sent events. `EventSource` cannot send an `Authorization` header, so two route handlers under `/api` read the session cookie on the server and pass the stream through: `/api/orders/[id]/stream` and `/api/notifications/stream`. The token never reaches the browser.

When the status of an order changes, the page asks the server for fresh data instead of patching it in the browser, so what you see is always what the API says. The bell keeps the unread count and shows the latest notifications.

## Sessions and the cart

Signing in stores the access token in an httpOnly cookie called `leleka_session`, so the browser never reads it. Every call to the API goes through the server: pages read it directly and the forms use server actions, which also means no CORS in the browser.

The cart lives in the browser's `localStorage` under `leleka_cart` and holds dishes from one restaurant at a time; adding a dish from another restaurant asks whether to start a new cart. Prices shown there are only a preview — the server prices the order again from the database when you place it.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3000 |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generates route types and runs the TypeScript check |
| `npm run build` | Production build |
| `npm run postinstall` | Copies the MapLibre worker into `public/maplibre/`; npm runs it after `npm install` |
| `npm start` | Serves the production build |

CI runs lint, typecheck and build (`.github/workflows/ci.yml`).

To put the site on a server, follow [the deploy guide](https://github.com/VitaliiDTS/prog-1/blob/main/docs/deploy.md) in the API repository.

## Structure

```text
public/
├─ brand/        logo and the stork in six animated poses
├─ food/         food illustrations, one per cuisine
└─ photos/       food photos under free licences
src/
├─ app/          routes (App Router), loading, error and not-found states
├─ components/   shared UI components
└─ lib/          API client, session, server actions, cart store, types, photo list and artwork rules
```

Pages are server components that call the API on every request, so the build does not need a running backend.

## Design

The brand is called Leleka (Ukrainian for stork). The palette is warm linen with deep navy and a poppy accent, headings use Unbounded and text uses Onest, both with Cyrillic. Colours, fonts and shadows are Tailwind theme tokens in `src/app/globals.css`.

The stork moves with the order: it waits, cooks, flies and celebrates (`src/components/order-stork.tsx`). The motion is CSS inside the SVG files in `public/brand/`, so it needs no library and no JavaScript, and it stops for people who ask their system for reduced motion.

Restaurants, dishes, prices and weights are real, but the photos are not of them: they show similar food. The photos come from Wikimedia Commons under free licences (public domain, CC0, CC BY and CC BY-SA), cropped to 3:2 and saved as WebP in `public/photos/`. The list of names is in `src/lib/photos.ts`, the authors and licences are in `src/lib/photo-credits.ts`, and the `/photos` page shows them to everybody. A photo keeps its own licence, whatever the licence of this code is.

The API stores only the name of a photo. To add one, put `<name>.webp` in `public/photos/` and write its name and credits in these two files; the admin can then choose it for a restaurant or a dish.

Where there is no photo, the site shows a drawing made for this project: a restaurant gets the one of its first cuisine, and a dish gets one by keywords in its name (`src/lib/artwork.ts`).
