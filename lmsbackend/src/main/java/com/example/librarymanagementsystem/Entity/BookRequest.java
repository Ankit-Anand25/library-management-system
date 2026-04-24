package com.example.librarymanagementsystem.Entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
public class BookRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User user;

    @ManyToOne(fetch = FetchType.EAGER)
    @JsonIgnoreProperties({"requests", "issueRecords"})
    private Book book;

//    @ManyToOne
//    private Book book;

    private String requestType; // "ISSUE" or "RETURN"
    private String status;      // "PENDING", "APPROVED", "REJECTED"
    private LocalDate requestDate;
}

