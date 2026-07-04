package com.patilgreen.society.controller;

import com.patilgreen.society.dto.ApiResponse;
import com.patilgreen.society.dto.AuthResponse;
import com.patilgreen.society.dto.LoginRequest;
import com.patilgreen.society.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/admin/login")
    public ResponseEntity<ApiResponse> adminLogin(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.adminLogin(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }

    @PostMapping("/owner/login")
    public ResponseEntity<ApiResponse> ownerLogin(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.ownerLogin(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }

    @PostMapping("/guard/login")
    public ResponseEntity<ApiResponse> guardLogin(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.guardLogin(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }
}
