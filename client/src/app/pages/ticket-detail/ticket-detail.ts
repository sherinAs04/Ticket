import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';

import {
  NewTicketInput,
  Ticket,
  TicketPriority,
  TicketStatus,
  TICKET_PRIORITIES,
  TICKET_STATUSES
} from '../../models/ticket.model';
import { TicketService } from '../../services/ticket.service';
import { StatusBadge } from '../../shared/status-badge/status-badge';
import { AiAssistantPanel } from '../../shared/ai-assistant-panel/ai-assistant-panel';
import { DatePipe } from '@angular/common';

type LoadState = 'loading' | 'loaded' | 'error';

@Component({
  selector: 'app-ticket-detail',
  imports: [StatusBadge, AiAssistantPanel, DatePipe, FormsModule],
  templateUrl: './ticket-detail.html',
  styleUrl: './ticket-detail.scss'
})
export class TicketDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ticketService = inject(TicketService);
  private readonly location = inject(Location);

  readonly state = signal<LoadState>('loading');

  readonly statuses: TicketStatus[] = TICKET_STATUSES;
  readonly priorities: TicketPriority[] = TICKET_PRIORITIES;

  readonly ticket = signal<Ticket | null>(null);

  // --- Edit ticket ---
  readonly showForm = signal(false);
  readonly form = signal<NewTicketInput | null>(null);
  readonly saving = signal(false);
  readonly formError = signal<string | null>(null);

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const id = params.get('id') ?? '';
          this.state.set('loading');
          return this.ticketService.getTicket(id).pipe(
            catchError(() => {
              this.state.set('error');
              return of<Ticket | null>(null);
            })
          );
        }),
        takeUntilDestroyed()
      )
      .subscribe((ticket) => {
        this.ticket.set(ticket);
        if (ticket) {
          this.state.set('loaded');
        }
      });
  }

  goBack(): void {
    // Return to wherever the user came from (e.g. the All Tickets list with its
    // page/scroll position). Fall back to the dashboard on a direct page load.
    if (history.length > 1) {
      this.location.back();
    } else {
      this.router.navigate(['/dashboard']);
    }
  }

  openEdit(): void {
    const current = this.ticket();
    if (!current) {
      return;
    }
    this.form.set({
      title: current.title,
      description: current.description,
      status: current.status,
      priority: current.priority,
      assignedTo: current.assignedTo,
      requesterName: current.requesterName
    });
    this.formError.set(null);
    this.showForm.set(true);
  }

  closeEdit(): void {
    if (this.saving()) {
      return;
    }
    this.showForm.set(false);
  }

  updateField<K extends keyof NewTicketInput>(key: K, value: NewTicketInput[K]): void {
    this.form.update((current) => (current ? { ...current, [key]: value } : current));
  }

  submitEdit(): void {
    const current = this.ticket();
    const value = this.form();
    if (!current || !value) {
      return;
    }
    if (!value.title.trim() || !value.description.trim()) {
      this.formError.set('Title and description are required.');
      return;
    }

    this.saving.set(true);
    this.formError.set(null);

    this.ticketService.updateTicket(current.id, value).subscribe({
      next: (updated) => {
        this.saving.set(false);
        this.showForm.set(false);
        // Update the view immediately with the saved ticket.
        this.ticket.set(updated);
      },
      error: () => {
        this.saving.set(false);
        this.formError.set('Could not save changes. Please try again.');
      }
    });
  }
}
