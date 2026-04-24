//AdminController
package com.example.librarymanagementsystem.Controller;

import com.example.librarymanagementsystem.DTO.RegisterRequestDTO;
import com.example.librarymanagementsystem.DTO.UserDTO;
import com.example.librarymanagementsystem.Entity.User;
import com.example.librarymanagementsystem.Service.AuthenticationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private AuthenticationService authenticationService;

    @PostMapping("/registeradminuser")
    public ResponseEntity<User> registerAdminUser(@RequestBody RegisterRequestDTO registerRequestDTO){

        return ResponseEntity.ok(authenticationService.registerAdminUser(registerRequestDTO));
    }

    @GetMapping("/allusers")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        return ResponseEntity.ok(authenticationService.getAllUsers());
    }

}