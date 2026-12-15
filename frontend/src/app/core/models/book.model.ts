import { Author } from './author.model';
import { Publisher } from './publisher.model';

export interface Book {
  id?: number;
  title: string;
  isbn: string;
  publisher?: Publisher | null;
  authors?: Author[];
}

export interface BookRequest {
  title: string;
  isbn: string;
  publisherId: number | null;
  authorIds: number[];
}
