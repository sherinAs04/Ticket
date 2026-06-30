import { Component, input } from '@angular/core';

import { TicketPriority, TicketStatus } from '../../models/ticket.model';

@Component({
  selector: 'app-status-badge',
  template: `
    <span
      class="badge"
      [class.badge--status]="kind() === 'status'"
      [class.badge--priority]="kind() === 'priority'"
      [attr.data-value]="value()"
    >
      {{ value() }}
    </span>
  `,
  styleUrl: './status-badge.scss'
})
export class StatusBadge {
  readonly value = input.required<TicketStatus | TicketPriority>();
  readonly kind = input<'status' | 'priority'>('status');
}
