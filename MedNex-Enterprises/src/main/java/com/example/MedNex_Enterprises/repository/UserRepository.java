package com.example.MedNex_Enterprises.repository;

import com.example.MedNex_Enterprises.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
}