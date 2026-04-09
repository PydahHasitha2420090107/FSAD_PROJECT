package com.example.resourcelibrary.controller;

import com.example.resourcelibrary.model.Item;
import com.example.resourcelibrary.model.User;
import com.example.resourcelibrary.service.ItemService;

import jakarta.servlet.http.HttpSession;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemService service;

    public ItemController(ItemService service) {
        this.service = service;
    }

    @GetMapping
    public List<Item> getItems() {
        return service.getAllItems();
    }

    @PostMapping
    public void addItem(@RequestBody Item item, HttpSession session) {
        User user = (User) session.getAttribute("loggedUser");

        if (user == null) {
            throw new RuntimeException("User not logged in");
        }

        service.addItem(item, user);
    }

    @PostMapping("/borrow/{id}")
    public void borrowItem(@PathVariable Long id, HttpSession session) {

        User user = (User) session.getAttribute("loggedUser");

        if (user == null) {
            throw new RuntimeException("User not logged in");
        }

        service.borrowItem(id, user.getEmail());
    }

    @PostMapping("/return/{id}")
    public void returnItem(@PathVariable Long id) {
        service.returnItem(id);
    }

    @GetMapping("/stats")
    public Map<String, Long> getStats() {

        Map<String, Long> stats = new HashMap<>();

        stats.put("total", service.getTotalItems());
        stats.put("available", service.getAvailableItems());
        stats.put("borrowed", service.getBorrowedItems());

        return stats;
    }
}