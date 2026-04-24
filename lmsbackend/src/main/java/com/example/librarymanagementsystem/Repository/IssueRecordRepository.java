package com.example.librarymanagementsystem.Repository;

import com.example.librarymanagementsystem.Entity.Book;
import com.example.librarymanagementsystem.Entity.IssueRecord;
import com.example.librarymanagementsystem.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface IssueRecordRepository extends JpaRepository<IssueRecord, Long> {

    // For user dashboard or tracking active issues
    List<IssueRecord> findByUserAndIsReturnedFalse(User user);

    // For return approval logic
    Optional<IssueRecord> findByUserAndBookAndIsReturnedFalse(User user, Book book);
}
