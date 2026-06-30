import { Component, OnDestroy, OnInit, output } from '@angular/core';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-search-bar',
  template: `
    <div class="search">
      <span class="search__icon" aria-hidden="true">🔍</span>
      <input
        type="search"
        class="search__input"
        placeholder="Search by ID, title, description, assignee or requester"
        aria-label="Search tickets"
        (input)="onInput($event)"
      />
    </div>
  `,
  styleUrl: './search-bar.scss'
})
export class SearchBar implements OnInit, OnDestroy {
  readonly search = output<string>();

  private readonly input$ = new Subject<string>();

  ngOnInit(): void {
    this.input$
      .pipe(debounceTime(250), distinctUntilChanged())
      .subscribe((value) => this.search.emit(value));
  }

  ngOnDestroy(): void {
    this.input$.complete();
  }

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.input$.next(value.trim());
  }
}
