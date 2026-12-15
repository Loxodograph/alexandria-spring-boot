import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Author } from '../models/author.model';
import { HalCollection, unwrapCollection } from '../models/hal-response.model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthorService {
  private readonly baseUrl = `${environment.apiUrl}/authors`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Author[]> {
    return this.http.get<Author[] | HalCollection<Author>>(this.baseUrl).pipe(
      map(response => unwrapCollection(response, 'authors'))
    );
  }

  getById(id: number): Observable<Author> {
    return this.http.get<Author>(`${this.baseUrl}/${id}`);
  }

  create(author: Author): Observable<Author> {
    return this.http.post<Author>(this.baseUrl, author);
  }

  update(id: number, author: Author): Observable<Author> {
    return this.http.put<Author>(`${this.baseUrl}/${id}`, author);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
