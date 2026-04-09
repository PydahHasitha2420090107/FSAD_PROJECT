package com.example.resourcelibrary.controller;

import com.example.resourcelibrary.model.User;
import com.example.resourcelibrary.repository.UserRepository;

import jakarta.servlet.http.HttpSession;

import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class LoginController {

    private final UserRepository userRepo;

    public LoginController(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    // ✅ LOGIN
    @PostMapping("/login")
    public User login(@RequestBody User userInput, HttpSession session) {

        Optional<User> existingUser = userRepo.findByEmail(userInput.getEmail());

        User user;

        if (existingUser.isPresent()) {
            user = existingUser.get();
        } else {
            userInput.setUsageCount(0);
            user = userRepo.save(userInput);
        }

        // 🔥 VERY IMPORTANT
        session.setAttribute("loggedUser", user);

        System.out.println("LOGIN SUCCESS: " + user.getEmail());

        return user;
    }

    // ✅ GET USER
    @GetMapping("/user")
    public User getUser(HttpSession session) {
        return (User) session.getAttribute("loggedUser");
    }

    // ✅ LOGOUT
    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();
        return "Logged out";
    }
}