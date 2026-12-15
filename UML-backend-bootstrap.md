# Backend UML class diagram with bootstrap seeding

```mermaid
classDiagram
    direction LR

    class Publisher {
        <<Entity>>
        +Long id
        +String name
        +LocalDateTime createdAt
        +LocalDateTime updatedAt
        +Set~Book~ books
    }

    class Author {
        <<Entity>>
        +Long id
        +String name
        +String biography
        +LocalDateTime createdAt
        +LocalDateTime updatedAt
        +Set~Book~ books
    }

    class Book {
        <<Entity>>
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

    class BookRequest {
        <<DTO>>
        +String title
        +String isbn
        +Long publisherId
        +List~Long~ authorIds
    }

    class BookService {
        <<Service>>
        +List~Book~ getAll()
        +Book getById(Long id)
        +Book create(BookRequest request)
        +Book update(Long id, BookRequest request)
        +void delete(Long id)
    }

    class BookController {
        <<RestController>>
        +ResponseEntity~List~Book~~ getAll()
        +ResponseEntity~Book~ getById(Long id)
        +ResponseEntity~Book~ create(BookRequest request)
        +ResponseEntity~Book~ update(Long id, BookRequest request)
        +ResponseEntity~Void~ delete(Long id)
    }

    class CommandLineRunner {
        <<interface>>
        +void run(String[] args)
    }

    class Bootstrap {
        <<Component>>
        -BookService bookService
        -AuthorRepository authorRepository
        -PublisherRepository publisherRepository
        +void run(String[] args)
        -boolean isDatabaseEmpty()
        -void seedInitialData()
    }

    Publisher "0..1" <-- "0..*" Book : published by
    Book "0..*" -- "0..*" Author : many-to-many

    BookController --> BookService : delegates to
    BookService --> Book : manages
    BookService --> BookRequest : accepts
    BookService --> BookRepository : persists books
    BookService --> AuthorRepository : resolves authorIds
    BookService --> PublisherRepository : resolves publisherId
    BookRepository --> Book : persists
    AuthorRepository --> Author : persists and REST exports
    PublisherRepository --> Publisher : persists and REST exports

    Bootstrap ..|> CommandLineRunner : implements
    Bootstrap --> BookService : seeds books
    Bootstrap --> AuthorRepository : seeds authors
    Bootstrap --> PublisherRepository : seeds publishers
```

## Bootstrap file

Implement the `Bootstrap` class in `Bootstrap.java` and register it as a Spring component. Its `run(String[] args)` method should check whether the database is empty before seeding. Use the repositories to save authors and publishers, then call `BookService` to create a book using their IDs. This makes seeding safe to run each time the application starts without repeatedly inserting duplicates.

A starter dataset could include publisher **Penguin Random House**, authors **George Orwell** and **Aldous Huxley**, and the book **1984** (ISBN `9780451524935`) associated with George Orwell. The `Book`-to-`Author` many-to-many relationship is persisted through the `books_authors` join table; that join table is not a domain entity in this diagram.

Books use a custom controller and service. Author and publisher CRUD endpoints are exposed directly by their Spring Data REST repositories, so they do not need separate controllers or services.
