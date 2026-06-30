import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

import { Ticket, TicketStatus } from '../../models/ticket.model';
import { TicketService } from '../../services/ticket.service';
import { SummaryCards } from '../../shared/summary-cards/summary-cards';
import { SearchBar } from '../../shared/search-bar/search-bar';
import { StatusFilter } from '../../shared/status-filter/status-filter';
import { TicketList } from '../../shared/ticket-list/ticket-list';
import { AiAssistantPanel } from '../../shared/ai-assistant-panel/ai-assistant-panel';

type LoadState = 'loading' | 'loaded' | 'error';

/** Dashboard is an overview — it shows only the most recent tickets. */
const RECENT_LIMIT = 6;

@Component({
  selector: 'app-dashboard',
  imports: [SummaryCards, SearchBar, StatusFilter, TicketList, AiAssistantPanel, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private readonly ticketService = inject(TicketService);
  private readonly router = inject(Router);

  readonly state = signal<LoadState>('loading');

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

  readonly searchTerm = signal('');
  readonly statusFilter = signal<'all' | TicketStatus>('all');
  readonly selectedTicket = signal<Ticket | null>(null);

  readonly filteredTickets = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const status = this.statusFilter();

    return this.tickets().filter((ticket) => {
      const matchesStatus = status === 'all' || ticket.status === status;
      if (!matchesStatus) {
        return false;
      }
      if (!term) {
        return true;
      }
      return [
        ticket.id,
        ticket.title,
        ticket.description,
        ticket.assignedTo,
        ticket.requesterName
      ]
        .join(' ')
        .toLowerCase()
        .includes(term);
    });
  });

  /** The most recently updated tickets, capped for the overview list. */
  readonly recentTickets = computed(() =>
    [...this.filteredTickets()]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, RECENT_LIMIT)
  );

  /** True when more tickets exist than are shown in the overview. */
  readonly hasMore = computed(() => this.filteredTickets().length > RECENT_LIMIT);

  constructor() {
    // Move out of the loading state once data resolves (unless an error occurred).
    effect(() => {
      const result = this.ticketsResult();
      if (result !== null && this.state() === 'loading') {
        this.state.set('loaded');
      }
    });
  }

  onSearch(term: string): void {
    this.searchTerm.set(term);
  }

  onStatusChange(status: 'all' | TicketStatus): void {
    this.statusFilter.set(status);
  }

  onPreviewSelect(event: Event): void {
    const id = (event.target as HTMLSelectElement).value;
    const ticket = this.tickets().find((t) => t.id === id) ?? null;
    this.selectedTicket.set(ticket);
  }

  openDetail(ticket: Ticket): void {
    this.router.navigate(['/tickets', ticket.id]);
  }
}
