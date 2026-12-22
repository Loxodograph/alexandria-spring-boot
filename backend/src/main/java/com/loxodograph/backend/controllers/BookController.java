package com.loxodograph.backend.controllers;

import com.loxodograph.backend.dtos.BookRequest;
import com.loxodograph.backend.dtos.BookResponse;
import com.loxodograph.backend.entities.Book;
import com.loxodograph.backend.services.BookService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api/books")
public class BookController {

  private final BookService bookService;

  public BookController(BookService bookService) {
    this.bookService = bookService;
  }

  @PostMapping
  public Book createBook(@RequestBody BookRequest request) {
    return bookService.addBook(request);
  }

//  @PostMapping
//  public BookRequest createBook(@RequestBody BookRequest request) {
//    System.out.println(request.getTitle());
//    System.out.println(request.getIsbn());
//    System.out.println(request.getPublisherId());
//    return null;
//  }

  @GetMapping
  public List<BookResponse> getAllBooks() {
    return bookService.getAllBooks();
  }
}
