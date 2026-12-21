package com.loxodograph.backend.services;

import com.loxodograph.backend.dao.BookRepository;
import com.loxodograph.backend.dtos.AuthorResponse;
import com.loxodograph.backend.dtos.BookResponse;
import com.loxodograph.backend.entities.Author;
import com.loxodograph.backend.entities.Book;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class BookService {
  private final BookRepository bookRepository;

  public BookService(BookRepository bookRepository) {
    this.bookRepository = bookRepository;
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
}
