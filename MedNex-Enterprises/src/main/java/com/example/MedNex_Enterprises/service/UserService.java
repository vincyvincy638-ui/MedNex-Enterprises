package com.example.MedNex_Enterprises.service;

import com.example.MedNex_Enterprises.model.User;
import com.example.MedNex_Enterprises.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull; // Add this import
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    // Added @NonNull here to satisfy the repository's safety check
    public User saveUser(@NonNull User user) {
        return userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}