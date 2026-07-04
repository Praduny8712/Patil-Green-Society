package com.patilgreen.society.service;

import com.patilgreen.society.dto.AuthResponse;
import com.patilgreen.society.dto.LoginRequest;
import com.patilgreen.society.entity.Admin;
import com.patilgreen.society.entity.FlatOwner;
import com.patilgreen.society.entity.Guard;
import com.patilgreen.society.exception.BadRequestException;
import com.patilgreen.society.repository.AdminRepository;
import com.patilgreen.society.repository.FlatOwnerRepository;
import com.patilgreen.society.repository.GuardRepository;
import com.patilgreen.society.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AdminRepository adminRepository;
    private final FlatOwnerRepository flatOwnerRepository;
    private final GuardRepository guardRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(AdminRepository adminRepository, FlatOwnerRepository flatOwnerRepository,
                       GuardRepository guardRepository,
                       PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.adminRepository = adminRepository;
        this.flatOwnerRepository = flatOwnerRepository;
        this.guardRepository = guardRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse adminLogin(LoginRequest request) {
        Admin admin = adminRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new BadRequestException("Invalid username or password"));

        if (!passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
            throw new BadRequestException("Invalid username or password");
        }

        String token = jwtUtil.generateToken(admin.getUsername(), "ADMIN", admin.getId());
        return new AuthResponse(token, "ADMIN", admin.getId(), admin.getName(), admin.getUsername());
    }

    public AuthResponse ownerLogin(LoginRequest request) {
        FlatOwner owner = flatOwnerRepository.findByLoginId(request.getUsername())
                .orElseThrow(() -> new BadRequestException("Invalid login ID or password"));

        if (!passwordEncoder.matches(request.getPassword(), owner.getPassword())) {
            throw new BadRequestException("Invalid login ID or password");
        }

        String token = jwtUtil.generateToken(owner.getLoginId(), "OWNER", owner.getId());
        return new AuthResponse(token, "OWNER", owner.getId(), owner.getOwnerName(), owner.getLoginId());
    }

    public AuthResponse guardLogin(LoginRequest request) {
        Guard guard = guardRepository.findByLoginId(request.getUsername())
                .orElseThrow(() -> new BadRequestException("Invalid login ID or password"));

        if (!passwordEncoder.matches(request.getPassword(), guard.getPassword())) {
            throw new BadRequestException("Invalid login ID or password");
        }

        String token = jwtUtil.generateToken(guard.getLoginId(), "GUARD", guard.getId());
        return new AuthResponse(token, "GUARD", guard.getId(), guard.getName(), guard.getLoginId());
    }
}
