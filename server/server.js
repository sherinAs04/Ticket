// Lightweight Express mock API server for the Ticket Dashboard.
// Serves ticket data and mock AI Assistant responses. No database is used.

const express = require('express');
const cors = require('cors');

const { tickets, saveTickets } = require('./data/tickets');
const { generateAiResponse } = require('./data/aiAssistant');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Simulate realistic network latency for a more authentic experience.
function withLatency(handler, ms = 350) {
  return (req, res) => setTimeout(() => handler(req, res), ms);
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'ticket-dashboard-mock-api' });
});

// GET /api/tickets - list of all tickets.
// Backward compatible: with no query params it returns the full array
// (used by the dashboard and analytics). When a `page` param is supplied it
// returns a paginated envelope with optional server-side search and sorting.
app.get(
  '/api/tickets',
  withLatency((req, res) => {
    const { page, pageSize, search, sort, dir } = req.query;

    if (page === undefined) {
      return res.json(tickets);
    }

    let result = [...tickets];

    // Server-side search across the main text fields.
    if (search) {
      const term = String(search).toLowerCase();
      result = result.filter((t) =>
        [t.id, t.title, t.description, t.assignedTo, t.requesterName]
          .join(' ')
          .toLowerCase()
          .includes(term)
      );
    }

    // Server-side sorting.
    if (sort) {
      const order = dir === 'asc' ? 1 : -1;
      const priorityRank = { Low: 1, Medium: 2, High: 3, Critical: 4 };
      result.sort((a, b) => {
        let comparison;
        if (sort === 'priority') {
          comparison = (priorityRank[a.priority] || 0) - (priorityRank[b.priority] || 0);
        } else if (sort === 'updatedAt') {
          comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
        } else {
          comparison = String(a[sort] ?? '').localeCompare(String(b[sort] ?? ''));
        }
        return comparison * order;
      });
    }

    const total = result.length;
    const currentPage = Math.max(1, parseInt(page, 10) || 1);
    const size = Math.min(100, Math.max(1, parseInt(pageSize, 10) || 10));
    const totalPages = Math.max(1, Math.ceil(total / size));
    const start = (currentPage - 1) * size;
    const items = result.slice(start, start + size);

    res.json({ items, total, page: currentPage, pageSize: size, totalPages });
  })
);

// GET /api/tickets/:id - single ticket detail
app.get(
  '/api/tickets/:id',
  withLatency((req, res) => {
    const ticket = tickets.find(
      (t) => t.id.toLowerCase() === String(req.params.id).toLowerCase()
    );

    if (!ticket) {
      return res.status(404).json({ message: `Ticket ${req.params.id} not found` });
    }

    res.json(ticket);
  })
);

// POST /api/tickets - create a new ticket (stored in memory only)
app.post(
  '/api/tickets',
  withLatency((req, res) => {
    const body = req.body || {};
    const title = String(body.title || '').trim();
    const description = String(body.description || '').trim();

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: 'title and description are required.' });
    }

    const allowedStatuses = ['Open', 'In Progress', 'Resolved', 'Closed'];
    const allowedPriorities = ['Low', 'Medium', 'High', 'Critical'];
    const status = allowedStatuses.includes(body.status) ? body.status : 'Open';
    const priority = allowedPriorities.includes(body.priority)
      ? body.priority
      : 'Medium';

    const highestId = tickets.reduce((max, t) => {
      const num = parseInt(String(t.id).replace(/\D/g, ''), 10);
      return Number.isNaN(num) ? max : Math.max(max, num);
    }, 1000);

    const now = new Date().toISOString();
    const newTicket = {
      id: `TKT-${highestId + 1}`,
      title,
      description,
      status,
      priority,
      assignedTo: String(body.assignedTo || '').trim() || 'Unassigned',
      requesterName: String(body.requesterName || '').trim() || 'Internal',
      createdAt: now,
      updatedAt: now,
      tags: Array.isArray(body.tags) ? body.tags : [],
      comments: []
    };

    tickets.unshift(newTicket);
    saveTickets();
    res.status(201).json(newTicket);
  })
);

// PUT /api/tickets/:id - update an existing ticket
app.put(
  '/api/tickets/:id',
  withLatency((req, res) => {
    const ticket = tickets.find(
      (t) => t.id.toLowerCase() === String(req.params.id).toLowerCase()
    );

    if (!ticket) {
      return res.status(404).json({ message: `Ticket ${req.params.id} not found` });
    }

    const body = req.body || {};
    const title = String(body.title || '').trim();
    const description = String(body.description || '').trim();

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: 'title and description are required.' });
    }

    const allowedStatuses = ['Open', 'In Progress', 'Resolved', 'Closed'];
    const allowedPriorities = ['Low', 'Medium', 'High', 'Critical'];

    ticket.title = title;
    ticket.description = description;
    if (allowedStatuses.includes(body.status)) {
      ticket.status = body.status;
    }
    if (allowedPriorities.includes(body.priority)) {
      ticket.priority = body.priority;
    }
    ticket.assignedTo = String(body.assignedTo || '').trim() || 'Unassigned';
    ticket.requesterName = String(body.requesterName || '').trim() || 'Internal';
    ticket.updatedAt = new Date().toISOString();

    saveTickets();
    res.json(ticket);
  })
);

// POST /api/ai-assistant - mock AI assistant response
app.post(
  '/api/ai-assistant',
  withLatency((req, res) => {
    const { ticketId, action } = req.body || {};

    if (!ticketId || !action) {
      return res
        .status(400)
        .json({ message: 'ticketId and action are required.' });
    }

    const ticket = tickets.find(
      (t) => t.id.toLowerCase() === String(ticketId).toLowerCase()
    );

    if (!ticket) {
      return res.status(404).json({ message: `Ticket ${ticketId} not found` });
    }

    const reply = generateAiResponse(ticket, action);
    res.json({
      ticketId: ticket.id,
      action,
      reply,
      generatedAt: new Date().toISOString()
    });
  }, 700)
);

app.listen(PORT, () => {
  console.log(`Ticket Dashboard mock API running at http://localhost:${PORT}`);
});
