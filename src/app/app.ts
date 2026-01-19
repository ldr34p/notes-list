import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NotesListComponent } from './notes-list/notes-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NotesListComponent],
  template: '<app-notes-list></app-notes-list>',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('notes-list');
}
