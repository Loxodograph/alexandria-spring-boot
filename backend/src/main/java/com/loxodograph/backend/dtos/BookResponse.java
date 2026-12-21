package com.loxodograph.backend.dtos;

import com.loxodograph.backend.entities.Publisher;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BookResponse {
  String title;
  String isbn;
  Publisher publisher;
  List<AuthorResponse> authors;


}
