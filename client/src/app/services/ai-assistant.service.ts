import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { AiAction, AiAssistantResponse } from '../models/ticket.model';

@Injectable({ providedIn: 'root' })
export class AiAssistantService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiBaseUrl}/ai-assistant`;

  ask(ticketId: string, action: AiAction): Observable<AiAssistantResponse> {
    return this.http.post<AiAssistantResponse>(this.url, { ticketId, action });
  }
}
