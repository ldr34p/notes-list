import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Note = {
  id: number;
  title: string;
  text: string;
  createdAt: number;
};

@Component({
  selector: 'app-notes-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './notes-list.html',
  styleUrls: ['./notes-list.css'],
})
export class NotesListComponent {
  private readonly storageKey = 'notes_list_v1';

  title = '';
  text = '';

  notes: Note[] = [];
  errorMsg = '';

  constructor() {
    this.notes = this.loadNotes();
  }

  private loadNotes(): Note[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Note[];
      if (!Array.isArray(parsed)) return [];
      return parsed.map((n) => ({
        id: Number(n.id),
        title: String(n.title ?? ''),
        text: String(n.text ?? ''),
        createdAt: Number(n.createdAt ?? Date.now()),
      }));
    } catch {
      return [];
    }
  }

  private saveNotes(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.notes));
  }

  get totalCount(): number {
    return this.notes.length;
  }

  addNote(): void {
    this.errorMsg = '';

    const title = this.title.trim();
    const text = this.text.trim();

    if (!title || !text) {
      this.errorMsg = 'Please enter a title and note text.';
      return;
    }

    const note: Note = {
      id: Date.now(),
      title,
      text,
      createdAt: Date.now(),
    };

    this.notes = [note, ...this.notes];
    this.saveNotes();

    this.title = '';
    this.text = '';
  }

  deleteNote(id: number): void {
    this.notes = this.notes.filter((n) => n.id !== id);
    this.saveNotes();
  }

  clearAll(): void {
    this.title = '';
    this.text = '';
  }

  trackById(_: number, note: Note): number {
    return note.id;
  }

  formatDate(ts: number): string {
    const d = new Date(ts);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
  }
}
