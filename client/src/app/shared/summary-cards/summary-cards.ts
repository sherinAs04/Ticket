import { Component, computed, input, output } from '@angular/core';

import { Ticket, TicketStatus } from '../../models/ticket.model';

interface SummaryCard {
  key: 'all' | TicketStatus;
  label: string;
  value: number;
  accent: string;
}

@Component({
  selector: 'app-summary-cards',
  template: `
    <div class="cards">
      @for (card of cards(); track card.key) {
        <button
          type="button"
          class="card"
          [class.card--active]="activeStatus() === card.key"
          [style.--accent]="card.accent"
          (click)="select.emit(card.key)"
        >
          <span class="card__value">{{ card.value }}</span>
          <span class="card__label">{{ card.label }}</span>
        </button>
      }
    </div>
  `,
  styleUrl: './summary-cards.scss'
})
export class SummaryCards {
  readonly tickets = input.required<Ticket[]>();
  readonly activeStatus = input<'all' | TicketStatus>('all');
  readonly select = output<'all' | TicketStatus>();

  readonly cards = computed<SummaryCard[]>(() => {
    const tickets = this.tickets();
    const countBy = (status: TicketStatus) =>
      tickets.filter((t) => t.status === status).length;

    return [
      { key: 'all', label: 'Total Tickets', value: tickets.length, accent: 'var(--primary)' },
      { key: 'Open', label: 'Open', value: countBy('Open'), accent: 'var(--status-open)' },
      {
        key: 'In Progress',
        label: 'In Progress',
        value: countBy('In Progress'),
        accent: 'var(--status-progress)'
      },
      {
        key: 'Resolved',
        label: 'Resolved',
        value: countBy('Resolved'),
        accent: 'var(--status-resolved)'
      }
    ];
  });
}
