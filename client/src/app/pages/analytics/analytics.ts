import { Component, computed, effect, inject, signal } from '@angular/core';
import { catchError, of } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { DecimalPipe } from '@angular/common';

import { Ticket, TicketStatus, TicketPriority } from '../../models/ticket.model';
import { TicketService } from '../../services/ticket.service';

type LoadState = 'loading' | 'loaded' | 'error';

interface Segment {
  label: string;
  count: number;
  percent: number;
  color: string;
  dash: number;
  offset: number;
}

interface Bar {
  label: string;
  count: number;
  percent: number;
  color: string;
}

const STATUS_META: { label: TicketStatus; color: string }[] = [
  { label: 'Open', color: 'var(--status-open)' },
  { label: 'In Progress', color: 'var(--status-progress)' },
  { label: 'Resolved', color: 'var(--status-resolved)' },
  { label: 'Closed', color: 'var(--status-closed)' }
];

const PRIORITY_META: { label: TicketPriority; color: string }[] = [
  { label: 'Low', color: 'var(--priority-low)' },
  { label: 'Medium', color: 'var(--priority-medium)' },
  { label: 'High', color: 'var(--priority-high)' },
  { label: 'Critical', color: 'var(--priority-critical)' }
];

@Component({
  selector: 'app-analytics',
  imports: [DecimalPipe],
  templateUrl: './analytics.html',
  styleUrl: './analytics.scss'
})
export class Analytics {
  private readonly ticketService = inject(TicketService);

  readonly state = signal<LoadState>('loading');
  readonly circumference = 2 * Math.PI * 60;

  private readonly ticketsResult = toSignal(
    this.ticketService.getTickets().pipe(
      catchError(() => {
        this.state.set('error');
        return of<Ticket[]>([]);
      })
    ),
    { initialValue: null }
  );

  readonly tickets = computed(() => this.ticketsResult() ?? []);
  readonly total = computed(() => this.tickets().length);

  readonly statusSegments = computed<Segment[]>(() => {
    const tickets = this.tickets();
    const total = tickets.length || 1;
    let offset = 0;

    return STATUS_META.map(({ label, color }) => {
      const count = tickets.filter((t) => t.status === label).length;
      const percent = (count / total) * 100;
      const dash = (count / total) * this.circumference;
      const segment: Segment = { label, count, percent, color, dash, offset };
      offset += dash;
      return segment;
    });
  });

  readonly priorityBars = computed<Bar[]>(() => {
    const tickets = this.tickets();
    const max = Math.max(1, ...PRIORITY_META.map(({ label }) => tickets.filter((t) => t.priority === label).length));

    return PRIORITY_META.map(({ label, color }) => {
      const count = tickets.filter((t) => t.priority === label).length;
      return { label, count, percent: (count / max) * 100, color };
    });
  });

  readonly openCount = computed(() => this.tickets().filter((t) => t.status === 'Open').length);
  readonly resolvedRate = computed(() => {
    const total = this.total();
    if (!total) {
      return 0;
    }
    const done = this.tickets().filter((t) => t.status === 'Resolved' || t.status === 'Closed').length;
    return Math.round((done / total) * 100);
  });
  readonly criticalCount = computed(() => this.tickets().filter((t) => t.priority === 'Critical').length);

  constructor() {
    effect(() => {
      if (this.ticketsResult() !== null && this.state() === 'loading') {
        this.state.set('loaded');
      }
    });
  }
}
