import { Component, inject, input, signal } from '@angular/core';

import { AiAction, Ticket } from '../../models/ticket.model';
import { AiAssistantService } from '../../services/ai-assistant.service';

interface ActionDef {
  action: AiAction;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-ai-assistant-panel',
  templateUrl: './ai-assistant-panel.html',
  styleUrl: './ai-assistant-panel.scss'
})
export class AiAssistantPanel {
  private readonly aiService = inject(AiAssistantService);

  readonly ticket = input<Ticket | null>(null);

  readonly actions: ActionDef[] = [
    { action: 'summarize', label: 'Summarize Ticket', icon: '📝' },
    { action: 'next-steps', label: 'Suggest Next Steps', icon: '✅' },
    { action: 'draft-reply', label: 'Draft Response', icon: '✉️' }
  ];

  readonly loading = signal(false);
  readonly activeAction = signal<AiAction | null>(null);
  readonly response = signal<string | null>(null);
  readonly error = signal<string | null>(null);

  run(action: AiAction): void {
    const ticket = this.ticket();
    if (!ticket || this.loading()) {
      return;
    }

    this.loading.set(true);
    this.activeAction.set(action);
    this.response.set(null);
    this.error.set(null);

    this.aiService.ask(ticket.id, action).subscribe({
      next: (res) => {
        this.response.set(res.reply);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('The AI assistant is unavailable. Please try again.');
        this.loading.set(false);
      }
    });
  }
}
