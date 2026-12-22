package com.loxodograph.backend.services;

import com.loxodograph.backend.dao.AuthorRepository;
import com.loxodograph.backend.dao.BookRepository;
import com.loxodograph.backend.dao.PublisherRepository;
import com.loxodograph.backend.dtos.AuthorResponse;
import com.loxodograph.backend.dtos.BookRequest;
import com.loxodograph.backend.dtos.BookResponse;
import com.loxodograph.backend.entities.Author;
import com.loxodograph.backend.entities.Book;
import com.loxodograph.backend.entities.Publisher;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class BookService {
  private final BookRepository bookRepository;
  private final PublisherRepository publisherRepository;
  private final AuthorRepository authorRepository;

  public BookService(BookRepository bookRepository, PublisherRepository publisherRepository, AuthorRepository authorRepository) {
    this.bookRepository = bookRepository;
    this.publisherRepository = publisherRepository;
    this.authorRepository = authorRepository;
  }

  public List<BookResponse> getAllBooks() {
    List<Book> books = bookRepository.findAll();
    List<BookResponse> bookResponses = new ArrayList<>();

    for(Book book : books){
      List<AuthorResponse> authorResponses = new ArrayList<>();
      for(Author author : book.getAuthors()){
        AuthorResponse authorResponse = new AuthorResponse(author.getName());
        authorResponses.add(authorResponse);
      }
      BookResponse bookResponse = new BookResponse(book.getTitle(), book.getIsbn(),
        book.getPublisher(), authorResponses);
      bookResponses.add(bookResponse);
    }
    return bookResponses;
  }

  public Book addBook(BookRequest bookRequest) {
    Publisher publisher = publisherRepository.findById(bookRequest.getPublisherId()).get();

    List<Long> authorIds = bookRequest.getAuthorIds();
    Set<Author> authors = new HashSet<>();

    for (Long id : authorIds) {
    Author author = authorRepository.findById(id).get();
    authors.add(author);
    }
    Book book = new Book();
    book.setTitle(bookRequest.getTitle());
    book.setIsbn(bookRequest.getIsbn());
    book.setPublisher(publisher);
    book.setAuthors(authors);

    bookRepository.save(book);
    return book;
  }
}
