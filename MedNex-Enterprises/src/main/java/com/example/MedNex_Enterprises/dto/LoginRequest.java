package com.example.MedNex_Enterprises.dto;

import com.example.MedNex_Enterprises.dto.LoginRequest;
import lombok.Data;

@Data
public class LoginRequest {
    private String username;
    private String password;
}