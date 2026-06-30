import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { EMPTY, catchError, switchMap } from 'rxjs';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';

import {
  NewTicketInput,
  PagedResult,
  Ticket,
  TicketPriority,
  TicketQuery,
  TicketStatus,
  TICKET_PRIORITIES,
  TICKET_STATUSES
} from '../../models/ticket.model';
import { TicketService } from '../../services/ticket.service';
import { SearchBar } from '../../shared/search-bar/search-bar';
import { StatusBadge } from '../../shared/status-badge/status-badge';
import { DatePipe } from '@angular/common';

type LoadState = 'loading' | 'loaded' | 'error';
type SortKey = 'id' | 'title' | 'status' | 'priority' | 'assignedTo' | 'updatedAt';
type SortDir = 'asc' | 'desc';

interface Column {
  key: SortKey;
  label: string;
}

const PAGE_SIZE = 10;

function emptyForm(): NewTicketInput {
  return {
    title: '',
    description: '',
    status: 'Open',
    priority: 'Medium',
    assignedTo: '',
    requesterName: ''
  };
}

@Component({
  selector: 'app-all-tickets',
  imports: [SearchBar, StatusBadge, DatePipe, FormsModule],
  templateUrl: './all-tickets.html',
  styleUrl: './all-tickets.scss'
})
export class AllTickets {
  private readonly ticketService = inject(TicketService);
  private readonly router = inject(Router);

  readonly state = signal<LoadState>('loading');

  readonly statuses: TicketStatus[] = TICKET_STATUSES;
  readonly priorities: TicketPriority[] = TICKET_PRIORITIES;

  readonly columns: Column[] = [
    { key: 'id', label: 'ID' },
    { key: 'title', label: 'Title' },
    { key: 'status', label: 'Status' },
    { key: 'priority', label: 'Priority' },
    { key: 'assignedTo', label: 'Assignee' },
    { key: 'updatedAt', label: 'Updated' }
  ];

  // --- Server-side pagination state ---
  readonly pageSize = PAGE_SIZE;
  readonly page = signal(1);
  readonly searchTerm = signal('');
  readonly sortKey = signal<SortKey>('updatedAt');
  readonly sortDir = signal<SortDir>('desc');

  /** A reload counter so create/edit can force a refresh of the current page. */
  private readonly reload = signal(0);

  private readonly query = computed<TicketQuery & { reload: number }>(() => ({
    page: this.page(),
    pageSize: this.pageSize,
    search: this.searchTerm() || undefined,
    sort: this.sortKey(),
    dir: this.sortDir(),
    reload: this.reload()
  }));

  private readonly result = toSignal(
    toObservable(this.query).pipe(
      switchMap((q) => {
        this.state.set('loading');
        return this.ticketService.getTicketsPage(q).pipe(
          catchError(() => {
            this.state.set('error');
            // Emit nothing so toSignal keeps the previously loaded page on screen.
            return EMPTY;
          })
        );
      })
    ),
    { initialValue: null }
  );

  readonly tickets = computed(() => this.result()?.items ?? []);
  readonly total = computed(() => this.result()?.total ?? 0);
  readonly totalPages = computed(() => this.result()?.totalPages ?? 1);

  /** True only until the very first response arrives (drives the full-page loader). */
  readonly firstLoad = computed(() => this.result() === null);
  /** True while a subsequent page/search/sort request is in flight. */
  readonly refreshing = computed(() => this.state() === 'loading' && this.result() !== null);
  /** True when a request failed but we still have previously loaded data on screen. */
  readonly refreshError = computed(() => this.state() === 'error' && this.result() !== null);

  /** Range label, e.g. "1–10 of 43". */
  readonly rangeStart = computed(() =>
    this.total() === 0 ? 0 : (this.page() - 1) * this.pageSize + 1
  );
  readonly rangeEnd = computed(() => Math.min(this.page() * this.pageSize, this.total()));

  /** Page numbers to render as buttons. */
  readonly pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, i) => i + 1)
  );

  constructor() {
    effect(() => {
      if (this.result() !== null && this.state() === 'loading') {
        this.state.set('loaded');
      }
    });
  }

  onSearch(term: string): void {
    this.searchTerm.set(term);
    this.page.set(1);
  }

  sortBy(key: SortKey): void {
    if (this.sortKey() === key) {
      this.sortDir.update((dir) => (dir === 'asc' ? 'desc' : 'asc'));
    } else {
      this.sortKey.set(key);
      this.sortDir.set('asc');
    }
    this.page.set(1);
  }

  sortIndicator(key: SortKey): string {
    if (this.sortKey() !== key) {
      return '';
    }
    return this.sortDir() === 'asc' ? '▲' : '▼';
  }

  goToPage(target: number): void {
    const clamped = Math.min(Math.max(1, target), this.totalPages());
    this.page.set(clamped);
  }

  prevPage(): void {
    this.goToPage(this.page() - 1);
  }

  nextPage(): void {
    this.goToPage(this.page() + 1);
  }

  openDetail(ticket: Ticket): void {
    this.router.navigate(['/tickets', ticket.id]);
  }

  // --- Create ticket ---

  readonly showForm = signal(false);
  readonly form = signal<NewTicketInput>(emptyForm());
  readonly saving = signal(false);
  readonly formError = signal<string | null>(null);

  openForm(): void {
    this.form.set(emptyForm());
    this.formError.set(null);
    this.showForm.set(true);
  }

  closeForm(): void {
    if (this.saving()) {
      return;
    }
    this.showForm.set(false);
  }

  updateField<K extends keyof NewTicketInput>(key: K, value: NewTicketInput[K]): void {
    this.form.update((current) => ({ ...current, [key]: value }));
  }

  submitForm(): void {
    const value = this.form();
    if (!value.title.trim() || !value.description.trim()) {
      this.formError.set('Title and description are required.');
      return;
    }

    this.saving.set(true);
    this.formError.set(null);

    this.ticketService.createTicket(value).subscribe({
      next: (created) => {
        this.saving.set(false);
        this.showForm.set(false);
        this.router.navigate(['/tickets', created.id]);
      },
      error: () => {
        this.saving.set(false);
        this.formError.set('Could not create the ticket. Please try again.');
      }
    });
  }
}
