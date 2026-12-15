import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Publisher } from '../../../core/models/publisher.model';
import { Author } from '../../../core/models/author.model';
import { BookRequest } from '../../../core/models/book.model';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.css'
})
export class BookFormComponent {
  @Input() publishers: Publisher[] = [];
  @Input() authors: Author[] = [];
  @Output() save = new EventEmitter<BookRequest>();

  form = this.fb.group({
    title: ['', Validators.required],
    isbn: ['', Validators.required],
    publisherId: [null as number | null],
    authorIds: [[] as number[]]
  });

  constructor(private fb: FormBuilder) {}

  onAuthorsChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const selectedIds = Array.from(select.selectedOptions).map(option => Number(option.value));
    this.form.patchValue({ authorIds: selectedIds });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.value;
    this.save.emit({
      title: value.title!,
      isbn: value.isbn!,
      publisherId: value.publisherId ?? null,
      authorIds: value.authorIds ?? []
    });
    this.form.reset({ title: '', isbn: '', publisherId: null, authorIds: [] });
  }
}
