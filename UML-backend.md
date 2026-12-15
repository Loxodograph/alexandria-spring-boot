# Backend UML class diagram with services and controllers

```mermaid
classDiagram
    class Publisher {
        +Long id
        +String name
        +LocalDateTime createdAt
        +LocalDateTime updatedAt
        +Set~Book~ books
    }

    class Author {
        +Long id
        +String name
        +String biography
        +LocalDateTime createdAt
        +LocalDateTime updatedAt
        +Set~Book~ books
    }

    class Book {
        +Long id
        +String title
        +String isbn
        +LocalDateTime createdAt
        +LocalDateTime updatedAt
        +Publisher publisher
        +Set~Author~ authors
    }

    class BookRepository {
        <<JpaRepository>>
        +List~Book~ findAll()
        +Optional~Book~ findById(Long id)
        +Book save(Book book)
        +void deleteById(Long id)
    }

    class AuthorRepository {
        <<JpaRepository, REST exported>>
        +List~Author~ findAll()
        +Optional~Author~ findById(Long id)
        +Author save(Author author)
        +void deleteById(Long id)
    }

    class PublisherRepository {
        <<JpaRepository, REST exported>>
        +List~Publisher~ findAll()
        +Optional~Publisher~ findById(Long id)
        +Publisher save(Publisher publisher)
        +void deleteById(Long id)
    }

    class BookService {
        +List~Book~ getAll()
        +Book getById(Long id)
        +Book create(BookRequest request)
        +Book update(Long id, BookRequest request)
        +void delete(Long id)
    }

    class BookController {
        +ResponseEntity~List~Book~~ getAll()
        +ResponseEntity~Book~ getById(Long id)
        +ResponseEntity~Book~ create(BookRequest request)
        +ResponseEntity~Book~ update(Long id, BookRequest request)
        +ResponseEntity~Void~ delete(Long id)
    }

    class BookRequest {
        +String title
        +String isbn
        +Long publisherId
        +List~Long~ authorIds
    }

    Publisher "0..1" <-- "0..*" Book : published by
    Book "0..*" -- "0..*" Author : many-to-many, written by

    BookController --> BookService : delegates to
    BookService --> Book : manages
    BookService --> BookRequest : accepts
    BookService --> BookRepository : persists books
    BookService --> AuthorRepository : resolves authorIds
    BookService --> PublisherRepository : resolves publisherId
    BookRepository --> Book : persists
    AuthorRepository --> Author : persists and REST exports
    PublisherRepository --> Publisher : persists and REST exports
```

The `Book` to `Author` association is many-to-many. It is persisted through the `books_authors` join table, which is not modeled as a domain entity.

Books use a custom controller and service so `BookRequest` can resolve `publisherId` and `authorIds`. Author and publisher CRUD endpoints are provided directly by their Spring Data REST repositories; they do not require separate controllers or services.