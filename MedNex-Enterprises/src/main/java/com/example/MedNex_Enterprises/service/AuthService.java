package com.example.MedNex_Enterprises.service;

import com.example.MedNex_Enterprises.model.User; // ✅ Correct
import com.example.MedNex_Enterprises.repository.UserRepository; // ✅ Correct
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public String login(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }

        return "dummy-jwt-token";
    }
}