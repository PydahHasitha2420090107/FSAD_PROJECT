package com.example.resourcelibrary.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.resourcelibrary.model.User;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}