package com.loxodograph.backend.entities;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.util.Date;
import java.util.HashSet;
import java.util.Set;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name="Authors")
public class Author {
  @Id
  @GeneratedValue(strategy= GenerationType.IDENTITY)
  @Column(name="id")
  private Long id;

  @Column(name="name")
  private String name;

  @Column(name="biography")
  private String biography;

  @JsonIgnore
  @ManyToMany(mappedBy = "authors")
  private Set<Book> books = new HashSet<>();

  @CreationTimestamp
  @Column(name="created_at")
  private Date create_date;

  @UpdateTimestamp
  @Column(name="updated_at")
  private Date updated_at;
}
