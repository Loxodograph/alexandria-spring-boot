# Domain UML class diagram

```mermaid
classDiagram
    direction LR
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



    Publisher "0..1" <-- "0..*" Book : published by

    Book "0..*" -- "0..*" Author : written by
```

