package com.loxodograph.backend.dtos;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class BookRequest {

  String title;
  String isbn;
  Long publisherId;
  List<Long> authorIds;
}
