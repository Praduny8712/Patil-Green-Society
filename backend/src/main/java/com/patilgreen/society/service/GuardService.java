package com.patilgreen.society.service;

import com.patilgreen.society.dto.GuardRequest;
import com.patilgreen.society.dto.GuardResponse;
import com.patilgreen.society.entity.Guard;
import com.patilgreen.society.exception.BadRequestException;
import com.patilgreen.society.exception.ResourceNotFoundException;
import com.patilgreen.society.repository.GuardRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class GuardService {

    private final GuardRepository guardRepository;
    private final PasswordEncoder passwordEncoder;
    private final SecureRandom random = new SecureRandom();

    public GuardService(GuardRepository guardRepository, PasswordEncoder passwordEncoder) {
        this.guardRepository = guardRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public GuardResponse create(GuardRequest request) {
        Guard guard = new Guard();
        mapRequest(guard, request);

        String loginId = generateLoginId(request.getName());
        String plainPassword = request.getPassword() != null && !request.getPassword().isBlank()
                ? request.getPassword() : generatePassword();

        guard.setLoginId(loginId);
        guard.setPassword(passwordEncoder.encode(plainPassword));

        Guard saved = guardRepository.save(guard);
        GuardResponse response = toResponse(saved);
        response.setPlainPassword(plainPassword);
        return response;
    }

    public GuardResponse update(Long id, GuardRequest request) {
        Guard guard = guardRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Guard not found"));
        mapRequest(guard, request);
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            guard.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        return toResponse(guardRepository.save(guard));
    }

    public GuardResponse getById(Long id) {
        return guardRepository.findById(id).map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Guard not found"));
    }

    public List<GuardResponse> getAll() {
        return guardRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public void delete(Long id) {
        if (!guardRepository.existsById(id)) {
            throw new BadRequestException("Guard not found");
        }
        guardRepository.deleteById(id);
    }

    public GuardResponse regeneratePassword(Long id) {
        Guard guard = guardRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Guard not found"));
        String plainPassword = generatePassword();
        guard.setPassword(passwordEncoder.encode(plainPassword));
        GuardResponse response = toResponse(guardRepository.save(guard));
        response.setPlainPassword(plainPassword);
        return response;
    }

    private void mapRequest(Guard guard, GuardRequest request) {
        guard.setName(request.getName());
        guard.setMobile(request.getMobile());
        guard.setAddress(request.getAddress());
        guard.setMonthlySalary(request.getMonthlySalary());
        if (request.getPhoto() != null) guard.setPhoto(request.getPhoto());
    }

    private String generateLoginId(String name) {
        String base = "GRD" + name.replaceAll("[^a-zA-Z0-9]", "").toUpperCase();
        if (base.length() > 8) base = base.substring(0, 8);
        String loginId = base;
        int counter = 1;
        while (guardRepository.existsByLoginId(loginId)) {
            loginId = base + counter++;
        }
        return loginId;
    }

    private String generatePassword() {
        String chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 8; i++) sb.append(chars.charAt(random.nextInt(chars.length())));
        return sb.toString();
    }

    private GuardResponse toResponse(Guard guard) {
        GuardResponse r = new GuardResponse();
        r.setId(guard.getId());
        r.setName(guard.getName());
        r.setMobile(guard.getMobile());
        r.setLoginId(guard.getLoginId());
        r.setPhoto(guard.getPhoto());
        r.setAddress(guard.getAddress());
        r.setMonthlySalary(guard.getMonthlySalary());
        r.setCreatedAt(guard.getCreatedAt());
        return r;
    }
}
