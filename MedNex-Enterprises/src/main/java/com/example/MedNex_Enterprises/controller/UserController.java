package com.example.MedNex_Enterprises.controller;

import com.example.MedNex_Enterprises.model.User;
import com.example.MedNex_Enterprises.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin
public class UserController {

    private final UserRepository repo;

    @GetMapping
    public List<User> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public User save(@NonNull @RequestBody User user) {
        return repo.save(user);
    }
}