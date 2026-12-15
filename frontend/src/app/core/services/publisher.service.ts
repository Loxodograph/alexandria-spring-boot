import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Publisher } from '../models/publisher.model';
import { HalCollection, unwrapCollection } from '../models/hal-response.model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PublisherService {
  private readonly baseUrl = `${environment.apiUrl}/publishers`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Publisher[]> {
    return this.http.get<Publisher[] | HalCollection<Publisher>>(this.baseUrl).pipe(
      map(response => unwrapCollection(response, 'publishers'))
    );
  }

  getById(id: number): Observable<Publisher> {
    return this.http.get<Publisher>(`${this.baseUrl}/${id}`);
  }

  create(publisher: Publisher): Observable<Publisher> {
    return this.http.post<Publisher>(this.baseUrl, publisher);
  }

  update(id: number, publisher: Publisher): Observable<Publisher> {
    return this.http.put<Publisher>(`${this.baseUrl}/${id}`, publisher);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
