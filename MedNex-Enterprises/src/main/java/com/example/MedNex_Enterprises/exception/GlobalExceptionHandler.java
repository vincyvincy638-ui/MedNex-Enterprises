package com.example.MedNex_Enterprises.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

        @ExceptionHandler(BadRequestException.class)
        public ResponseEntity<?> handleBadRequest(BadRequestException ex) {
                Map<String, Object> error = new HashMap<>();
                error.put("success", false);
                error.put("message", ex.getMessage());
                error.put("timestamp", LocalDateTime.now());

                return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
        }

        @ExceptionHandler(Exception.class)
        public ResponseEntity<?> handleGeneral(Exception ex) {
                Map<String, Object> error = new HashMap<>();
                error.put("success", false);
                error.put("message", "Something went wrong");
                error.put("timestamp", LocalDateTime.now());

                return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
        }
}