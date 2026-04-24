package com.example.librarymanagementsystem.DTO;

import lombok.Data;
import java.time.LocalDate;

@Data
public class IssueRecordDto {
    private Long id;
    private String username;
    private String bookTitle;
    private LocalDate issueDate;
    private LocalDate dueDate;
    private LocalDate returnDate;
    private Boolean isReturned;
}
