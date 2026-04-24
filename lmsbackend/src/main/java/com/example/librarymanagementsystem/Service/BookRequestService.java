package com.example.librarymanagementsystem.Service;

import com.example.librarymanagementsystem.Entity.Book;
import com.example.librarymanagementsystem.Entity.BookRequest;
import com.example.librarymanagementsystem.Entity.IssueRecord;
import com.example.librarymanagementsystem.Entity.User;
import com.example.librarymanagementsystem.Repository.BookRepository;
import com.example.librarymanagementsystem.Repository.BookRequestRepository;
import com.example.librarymanagementsystem.Repository.IssueRecordRepository;
import com.example.librarymanagementsystem.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class BookRequestService {

    @Autowired
    private BookRequestRepository bookRequestRepo;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private IssueRecordRepository issueRecordRepository;

    public BookRequest createRequest(Long bookId, String type) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username).orElseThrow();
        Book book = bookRepository.findById(bookId).orElseThrow();

        BookRequest request = new BookRequest();
        request.setUser(user);
        request.setBook(book);
        request.setRequestType(type.toUpperCase());
        request.setStatus("PENDING");
        request.setRequestDate(LocalDate.now());

        return bookRequestRepo.save(request);
    }

    public List<BookRequest> getAllPendingRequests() {
        return bookRequestRepo.findByStatus("PENDING");
    }

    public BookRequest approveRequest(Long requestId) {
        BookRequest request = bookRequestRepo.findById(requestId).orElseThrow();
        Book book = request.getBook();
        User user = request.getUser();

        if (request.getRequestType().equalsIgnoreCase("ISSUE")) {
            if (book.getQuantity() <= 0) {
                throw new RuntimeException("Book is not available for issuing.");
            }

            IssueRecord issue = new IssueRecord();
            issue.setUser(user);
            issue.setBook(book);
            issue.setIssueDate(LocalDate.now());
            issue.setDueDate(LocalDate.now().plusDays(14));
            issue.setIsReturned(false);

            issueRecordRepository.save(issue);

            book.setQuantity(book.getQuantity() - 1);
            book.setIsAvailable(book.getQuantity() > 0);
            bookRepository.save(book);

            request.setStatus("APPROVED");
            return bookRequestRepo.save(request);
        }

        if (request.getRequestType().equalsIgnoreCase("RETURN")) {
            Optional<IssueRecord> optional = issueRecordRepository.findByUserAndBookAndIsReturnedFalse(user, book);

            if (optional.isEmpty()) {
                request.setStatus("FAILED");
                bookRequestRepo.save(request);
                throw new RuntimeException("Return failed: No active issue record found.");
            }

            IssueRecord record = optional.get();
            record.setIsReturned(true);
            record.setReturnDate(LocalDate.now());
            issueRecordRepository.save(record);

            book.setQuantity(book.getQuantity() + 1);
            book.setIsAvailable(true);
            bookRepository.save(book);

            request.setStatus("APPROVED");
            return bookRequestRepo.save(request);
        }

        throw new RuntimeException("Invalid request type.");
    }

    public BookRequest rejectRequest(Long requestId) {
        BookRequest request = bookRequestRepo.findById(requestId).orElseThrow();
        request.setStatus("REJECTED");
        return bookRequestRepo.save(request);
    }
}
