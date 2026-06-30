import { Component, input, output } from '@angular/core';

import { TICKET_STATUSES, TicketStatus } from '../../models/ticket.model';

@Component({
  selector: 'app-status-filter',
  template: `
    <div class="filter" role="group" aria-label="Filter by status">
      <button
        type="button"
        class="filter__btn"
        [class.filter__btn--active]="selected() === 'all'"
        (click)="change.emit('all')"
      >
        All
      </button>
      @for (status of statuses; track status) {
        <button
          type="button"
          class="filter__btn"
          [class.filter__btn--active]="selected() === status"
          (click)="change.emit(status)"
        >
          {{ status }}
        </button>
      }
    </div>
  `,
  styleUrl: './status-filter.scss'
})
export class StatusFilter {
  readonly statuses = TICKET_STATUSES;
  readonly selected = input<'all' | TicketStatus>('all');
  readonly change = output<'all' | TicketStatus>();
}
