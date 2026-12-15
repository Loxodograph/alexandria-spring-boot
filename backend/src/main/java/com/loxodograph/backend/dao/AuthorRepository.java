package com.loxodograph.backend.dao;

import com.loxodograph.backend.entities.Author;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin
public interface AuthorRepository extends JpaRepository<Author,Long> {
}
