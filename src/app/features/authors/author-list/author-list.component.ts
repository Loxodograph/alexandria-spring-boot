import { Component, OnInit } from '@angular/core';
import { AuthorService } from '../../../core/services/author.service';
import { Author } from '../../../core/models/author.model';
import { AuthorFormComponent } from '../author-form/author-form.component';

@Component({
  selector: 'app-author-list',
  standalone: true,
  imports: [AuthorFormComponent],
  templateUrl: './author-list.component.html',
  styleUrl: './author-list.component.css'
})
export class AuthorListComponent implements OnInit {
  authors: Author[] = [];

  constructor(private authorService: AuthorService) {}

  ngOnInit(): void {
    this.loadAuthors();
  }

  loadAuthors(): void {
    this.authorService.getAll().subscribe(authors => (this.authors = authors));
  }

  onAddAuthor(author: Author): void {
    this.authorService.create(author).subscribe(() => this.loadAuthors());
  }

  onDeleteAuthor(id: number | undefined): void {
    if (id == null) {
      return;
    }
    this.authorService.delete(id).subscribe(() => this.loadAuthors());
  }
}
