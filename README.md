# Ticket Dashboard

A responsive support **Ticket Dashboard** built with modern **Angular (v20) + TypeScript** for the client and a lightweight **Node.js + Express** mock API for the server.

The app lets you view tickets, search them, filter by status, open a ticket detail page, create and edit tickets, and interact with a **mock AI Assistant**. All data is served over real HTTP, so requests are visible in the browser **Network** tab.

> No real database is used. Ticket data starts from static seed data and is persisted to a local JSON file (`server/data/tickets.store.json`) on the mock server.

---

## Tech Stack

- **Client:** Angular 20, TypeScript, SCSS, Angular Router, HttpClient, RxJS, Signals
- **Server:** Node.js, Express (mock REST API), CORS
- **Database:** None (in-memory mock data)

---

## Features

- Fetch ticket list from the API
- Search tickets by ID, title, description, assignee, or requester (debounced)
- Filter tickets by status (All / Open / In Progress / Resolved / Closed)
- Summary KPI cards (Total / Open / In Progress / Resolved) that also act as quick filters
- Dashboard shows the most recent tickets with a "View all tickets" link
- All Tickets page with server-side pagination, search, and sortable columns
- Create new tickets and edit existing ones (changes persist on the mock server)
- Ticket detail page with description, metadata, tags, and activity history
- AI Assistant panel (mock) with three actions: Summarize, Suggest Next Steps, Draft Response
- Light and dark theme switcher (preference saved to local storage)
- Loading, empty, and error states (failed refreshes keep the last loaded results)
- Fully responsive layout (desktop / tablet / mobile)

---

## Project Structure

```
New_dashbaord/
├── client/                 # Angular 20 application
│   ├── src/app/
│   │   ├── models/         # TypeScript interfaces
│   │   ├── services/       # API + theme services
│   │   ├── shared/         # Reusable components
│   │   ├── pages/          # Dashboard + Ticket detail
│   │   └── app.routes.ts   # Routing
│   └── proxy.conf.json     # Proxies /api -> mock server
└── server/                 # Express mock API
    ├── data/               # Mock tickets + AI responses
    └── server.js           # API endpoints
```

---

## Prerequisites

- **Node.js 20.19+ / 22.12+ / 24+** and npm

Check your version:

```bash
node -v
npm -v
```

---

## Getting Started

You need **two terminals** — one for the mock API, one for the Angular app.

### 1. Start the mock API server

```bash
cd server
npm install
npm start
```

The API runs at **http://localhost:4000**.

### 2. Start the Angular client

```bash
cd client
npm install
npm start
```

The app runs at **http://localhost:4200** and proxies `/api` requests to the mock server.

Open **http://localhost:4200** in your browser.

---

## API Endpoints (Mock Server)

| Method | Endpoint              | Description                         |
| ------ | --------------------- | ----------------------------------- |
| GET    | `/api/health`         | Health check                        |
| GET    | `/api/tickets`        | List tickets (supports `page`, `pageSize`, `search`, `sort`, `dir`) |
| GET    | `/api/tickets/:id`    | Get a single ticket by ID           |
| POST   | `/api/tickets`        | Create a new ticket                 |
| PUT    | `/api/tickets/:id`    | Update an existing ticket           |
| POST   | `/api/ai-assistant`   | Mock AI response for a ticket/action |

When `page` is provided, `GET /api/tickets` returns a paged envelope `{ items, total, page, pageSize, totalPages }`. Without `page`, it returns the full array.

`POST /api/ai-assistant` body:

```json
{ "ticketId": "TKT-1001", "action": "summarize" }
```

`action` can be: `summarize`, `next-steps`, or `draft-reply`.

---

## Notes

- The backend is a **mock API** — there is **no database**. Tickets persist to a local JSON file (`server/data/tickets.store.json`), which is generated from the seed data and is **not committed** to version control.
- API calls are real HTTP requests and appear in the browser **Network** tab.
- The AI Assistant returns **templated mock responses** derived from ticket content; no real AI/LLM is called.
