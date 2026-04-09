package com.example.resourcelibrary.service;

import com.example.resourcelibrary.model.Item;
import com.example.resourcelibrary.model.User;
import com.example.resourcelibrary.repository.ItemRepository;
import com.example.resourcelibrary.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepo;
    private final UserRepository userRepo;

    public ItemService(ItemRepository itemRepo, UserRepository userRepo) {
        this.itemRepo = itemRepo;
        this.userRepo = userRepo;
    }

    public List<Item> getAllItems() {
        return itemRepo.findAll();
    }

    public void addItem(Item item, User user) {

        item.setStatus("AVAILABLE");
        item.setUsageCount(0);
        item.setOwner(user);

        // ✅ FIX: ensure category saved properly
        if (item.getCategory() != null && !item.getCategory().isEmpty()) {
            item.setCategory(item.getCategory().toUpperCase());
        } else {
            item.setCategory("OTHERS");
        }

        itemRepo.save(item);
    }

    @Transactional
    public void borrowItem(Long itemId, String userEmail) {

        Item item = itemRepo.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found"));

        if ("BORROWED".equals(item.getStatus())) {
            throw new RuntimeException("Item already borrowed");
        }

        User user = userRepo.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        item.setUsageCount(item.getUsageCount() + 1);
        item.setBorrower(user);
        item.setStatus("BORROWED");

        itemRepo.save(item);
    }

    public void returnItem(Long id) {
        Item item = itemRepo.findById(id).orElseThrow();
        item.setStatus("AVAILABLE");
        item.setBorrower(null);
        itemRepo.save(item);
    }

    public long getTotalItems() {
        return itemRepo.count();
    }

    public long getAvailableItems() {
        return itemRepo.findAll().stream()
                .filter(i -> "AVAILABLE".equalsIgnoreCase(i.getStatus()))
                .count();
    }

    public long getBorrowedItems() {
        return itemRepo.findAll().stream()
                .filter(i -> "BORROWED".equalsIgnoreCase(i.getStatus()))
                .count();
    }
}