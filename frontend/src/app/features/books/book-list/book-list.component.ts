import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { BookService } from '../../../core/services/book.service';
import { PublisherService } from '../../../core/services/publisher.service';
import { AuthorService } from '../../../core/services/author.service';
import { Book, BookRequest } from '../../../core/models/book.model';
import { Publisher } from '../../../core/models/publisher.model';
import { Author } from '../../../core/models/author.model';
import { BookFormComponent } from '../book-form/book-form.component';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [BookFormComponent],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css'
})
export class BookListComponent implements OnInit {
  books: Book[] = [];
  publishers: Publisher[] = [];
  authors: Author[] = [];

  constructor(
    private bookService: BookService,
    private publisherService: PublisherService,
    private authorService: AuthorService
  ) {}

  ngOnInit(): void {
    this.loadBooks();
    this.loadLookups();
  }

  loadBooks(): void {
    this.bookService.getAll().subscribe(books => (this.books = books));
  }

  loadLookups(): void {
    forkJoin({
      publishers: this.publisherService.getAll(),
      authors: this.authorService.getAll()
    }).subscribe(({ publishers, authors }) => {
      this.publishers = publishers;
      this.authors = authors;
    });
  }

  onAddBook(book: BookRequest): void {
    this.bookService.create(book).subscribe(() => this.loadBooks());
  }

  onDeleteBook(id: number | undefined): void {
    if (id == null) {
      return;
    }
    this.bookService.delete(id).subscribe(() => this.loadBooks());
  }

  authorNames(book: Book): string {
    return book.authors?.map(author => author.name).join(', ') || '—';
  }
}
