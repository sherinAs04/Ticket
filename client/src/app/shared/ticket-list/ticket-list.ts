import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';

import { Ticket } from '../../models/ticket.model';
import { StatusBadge } from '../status-badge/status-badge';

@Component({
  selector: 'app-ticket-list',
  imports: [DatePipe, StatusBadge],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.scss'
})
export class TicketList {
  readonly tickets = input.required<Ticket[]>();
  readonly selectedId = input<string | null>(null);
  readonly open = output<Ticket>();
}
