package com.loxodograph.backend.controllers;

import com.loxodograph.backend.dtos.BookRequest;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
@RequestMapping("/api/books")
public class BookController {

  @PostMapping
  public void createBook(@RequestBody BookRequest request) {
    System.out.println(request.getTitle());
    System.out.println(request.getIsbn());
    System.out.println(request.getPublisherId());
  }
}
