```mermaid
erDiagram
    PUBLISHERS {
        BIGINT id PK "Publisher ID"
        VARCHAR name
        DATETIME created_at
        DATETIME updated_at
    }
    AUTHORS {
        BIGINT id PK "Author ID"
        VARCHAR name
        TEXT biography
        DATETIME created_at
        DATETIME updated_at
    }
    BOOKS {
        BIGINT id PK "Book ID"
        VARCHAR title
        VARCHAR isbn
        BIGINT publisher_id FK "Publisher ID"
        DATETIME created_at
        DATETIME updated_at
    }
    BOOKS_AUTHORS {
        BIGINT book_id PK, FK "Book ID"
        BIGINT author_id PK, FK "Author ID"
    }

    BOOKS ||--o{ BOOKS_AUTHORS : has
```