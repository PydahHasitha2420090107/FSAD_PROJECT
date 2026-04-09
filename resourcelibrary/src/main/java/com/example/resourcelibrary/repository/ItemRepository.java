package com.example.resourcelibrary.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.resourcelibrary.model.Item;

public interface ItemRepository extends JpaRepository<Item, Long> {
}