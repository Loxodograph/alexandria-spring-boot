import { Routes } from '@angular/router';
import { PublisherListComponent } from './features/publishers/publisher-list/publisher-list.component';
import { AuthorListComponent } from './features/authors/author-list/author-list.component';
import { BookListComponent } from './features/books/book-list/book-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },
  { path: 'books', component: BookListComponent },
  { path: 'authors', component: AuthorListComponent },
  { path: 'publishers', component: PublisherListComponent },
  { path: '**', redirectTo: 'books' }
];
