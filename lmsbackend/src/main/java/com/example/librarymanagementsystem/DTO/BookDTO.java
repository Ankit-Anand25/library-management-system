//BookDTO
package com.example.librarymanagementsystem.DTO;

import lombok.Data;

@Data
public class BookDTO {

    private String title;
    private String author;
    private String isbn;
    private Integer quantity;
    private Boolean isAvailable;

    private String imageBase64;
}
