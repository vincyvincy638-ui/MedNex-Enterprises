package com.example.MedNex_Enterprises.controller;

import com.example.MedNex_Enterprises.service.AuthService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public Map<String, String> login(
            @RequestHeader("X-Tenant-ID") String tenant,
            @RequestBody Map<String, String> request) {

        String token = authService.login(
                request.get("email"),
                request.get("password"));

        return Map.of("token", token);
    }
}
