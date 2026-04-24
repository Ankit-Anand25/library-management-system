package com.example.librarymanagementsystem.Repository;

import com.example.librarymanagementsystem.Entity.BookRequest;
import com.example.librarymanagementsystem.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookRequestRepository extends JpaRepository<BookRequest, Long> {
    List<BookRequest> findByStatus(String status);
    List<BookRequest> findByUser(User user);
}
