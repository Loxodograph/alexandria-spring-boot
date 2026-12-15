import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable, of } from 'rxjs';
import { map, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Book, BookRequest } from '../models/book.model';
import { Author } from '../models/author.model';
import { Publisher } from '../models/publisher.model';
import { HalCollection, HalLink, unwrapCollection } from '../models/hal-response.model';

interface HalBook extends Book {
  _links?: {
    publisher?: HalLink;
    authors?: HalLink;
  };
}

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private readonly baseUrl = `${environment.apiUrl}/books`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Book[]> {
    return this.http.get<HalBook[] | HalCollection<HalBook>>(this.baseUrl).pipe(
      map(response => unwrapCollection(response, 'books')),
      switchMap(books => books.length
        ? forkJoin(books.map(book => this.hydrateBook(book)))
        : of([] as Book[]))
    );
  }

  getById(id: number): Observable<Book> {
    return this.http.get<HalBook>(`${this.baseUrl}/${id}`).pipe(
      switchMap(book => this.hydrateBook(book))
    );
  }

  create(book: BookRequest): Observable<Book> {
    return this.http.post<Book>(this.baseUrl, book);
  }

  update(id: number, book: BookRequest): Observable<Book> {
    return this.http.put<Book>(`${this.baseUrl}/${id}`, book);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  private hydrateBook(book: HalBook): Observable<Book> {
    const { _links, ...bookData } = book;
    const publisherRequest = _links?.publisher
      ? this.http.get<Publisher>(_links.publisher.href)
      : of(bookData.publisher ?? null);
    const authorsRequest = _links?.authors
      ? this.http.get<HalCollection<Author>>(_links.authors.href).pipe(
        map(response => unwrapCollection(response, 'authors'))
      )
      : of(bookData.authors ?? []);

    return forkJoin({ publisher: publisherRequest, authors: authorsRequest }).pipe(
      map(({ publisher, authors }) => ({ ...bookData, publisher, authors }))
    );
  }
}
