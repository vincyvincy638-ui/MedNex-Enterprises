package com.example.MedNex_Enterprises.repository;

import com.example.MedNex_Enterprises.model.User; // ✅ Correct import
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);
}