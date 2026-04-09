package com.example.resourcelibrary.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.resourcelibrary.model.Transaction;

import java.util.Optional;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    // 🔥 Get active borrower
    Optional<Transaction> findTopByItemIdAndReturnDateIsNullOrderByBorrowDateDesc(Long itemId);
}