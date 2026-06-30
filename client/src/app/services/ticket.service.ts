import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, shareReplay, tap } from 'rxjs';

import { environment } from '../../environments/environment';
import { NewTicketInput, PagedResult, Ticket, TicketQuery } from '../models/ticket.model';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/tickets`;

  /** Simple in-memory cache of the ticket list to avoid refetching. */
  private ticketsCache$?: Observable<Ticket[]>;

  getTickets(forceRefresh = false): Observable<Ticket[]> {
    if (forceRefresh || !this.ticketsCache$) {
      this.ticketsCache$ = this.http
        .get<Ticket[]>(this.baseUrl)
        .pipe(shareReplay({ bufferSize: 1, refCount: false }));
    }
    return this.ticketsCache$;
  }

  getTicket(id: string): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.baseUrl}/${id}`);
  }

  /** Server-side paginated list with optional search and sorting. */
  getTicketsPage(query: TicketQuery): Observable<PagedResult<Ticket>> {
    let params = new HttpParams()
      .set('page', String(query.page))
      .set('pageSize', String(query.pageSize));

    if (query.search) {
      params = params.set('search', query.search);
    }
    if (query.sort) {
      params = params.set('sort', query.sort).set('dir', query.dir ?? 'asc');
    }

    return this.http.get<PagedResult<Ticket>>(this.baseUrl, { params });
  }

  createTicket(input: NewTicketInput): Observable<Ticket> {
    return this.http.post<Ticket>(this.baseUrl, input).pipe(
      tap(() => {
        // Invalidate the cache so the next list fetch includes the new ticket.
        this.ticketsCache$ = undefined;
      })
    );
  }

  updateTicket(id: string, input: NewTicketInput): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.baseUrl}/${id}`, input).pipe(
      tap(() => {
        // Invalidate the cache so the list reflects the edited ticket.
        this.ticketsCache$ = undefined;
      })
    );
  }
}
