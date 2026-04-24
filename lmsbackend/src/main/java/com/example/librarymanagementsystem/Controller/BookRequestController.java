package com.example.librarymanagementsystem.Controller;

import com.example.librarymanagementsystem.Entity.BookRequest;
import com.example.librarymanagementsystem.Service.BookRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookrequests")
public class BookRequestController {

    @Autowired
    private BookRequestService requestService;

    @PostMapping("/request/{bookId}/{type}")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public ResponseEntity<BookRequest> requestBook(@PathVariable Long bookId, @PathVariable String type) {
        return ResponseEntity.ok(requestService.createRequest(bookId, type));
    }

    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<BookRequest>> getAllPending() {
        return ResponseEntity.ok(requestService.getAllPendingRequests());
    }

    @PostMapping("/approve/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BookRequest> approve(@PathVariable Long id) {
        return ResponseEntity.ok(requestService.approveRequest(id));
    }

    @PostMapping("/reject/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BookRequest> reject(@PathVariable Long id) {
        return ResponseEntity.ok(requestService.rejectRequest(id));
    }
}
