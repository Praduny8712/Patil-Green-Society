package com.patilgreen.society.service;

import com.patilgreen.society.dto.*;
import com.patilgreen.society.entity.FamilyMember;
import com.patilgreen.society.entity.FlatOwner;
import com.patilgreen.society.exception.BadRequestException;
import com.patilgreen.society.exception.ResourceNotFoundException;
import com.patilgreen.society.repository.FlatOwnerRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FlatOwnerService {

    private final FlatOwnerRepository flatOwnerRepository;
    private final PasswordEncoder passwordEncoder;
    private final SecureRandom random = new SecureRandom();

    public FlatOwnerService(FlatOwnerRepository flatOwnerRepository, PasswordEncoder passwordEncoder) {
        this.flatOwnerRepository = flatOwnerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public FlatOwnerResponse create(FlatOwnerRequest request) {
        if (flatOwnerRepository.existsByFlatNumber(request.getFlatNumber())) {
            throw new BadRequestException("Flat number already exists");
        }
        if (request.getEmail() != null && flatOwnerRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already exists");
        }

        FlatOwner owner = new FlatOwner();
        mapRequestToEntity(request, owner);

        String loginId = generateLoginId(request.getFlatNumber());
        String plainPassword = request.getPassword() != null && !request.getPassword().isBlank()
                ? request.getPassword() : generatePassword();

        owner.setLoginId(loginId);
        owner.setPassword(passwordEncoder.encode(plainPassword));

        if (request.getFamilyMembers() != null) {
            for (FamilyMemberDto dto : request.getFamilyMembers()) {
                FamilyMember member = new FamilyMember();
                member.setMemberName(dto.getMemberName());
                member.setAge(dto.getAge());
                member.setRelation(dto.getRelation());
                member.setMobile(dto.getMobile());
                owner.addFamilyMember(member);
            }
        }

        FlatOwner saved = flatOwnerRepository.save(owner);
        FlatOwnerResponse response = toResponse(saved);
        response.setPlainPassword(plainPassword);
        return response;
    }

    @Transactional
    public FlatOwnerResponse update(Long id, FlatOwnerRequest request) {
        FlatOwner owner = flatOwnerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Flat owner not found"));

        if (!owner.getFlatNumber().equals(request.getFlatNumber())
                && flatOwnerRepository.existsByFlatNumber(request.getFlatNumber())) {
            throw new BadRequestException("Flat number already exists");
        }

        mapRequestToEntity(request, owner);

        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            owner.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        owner.getFamilyMembers().clear();
        if (request.getFamilyMembers() != null) {
            for (FamilyMemberDto dto : request.getFamilyMembers()) {
                FamilyMember member = new FamilyMember();
                member.setMemberName(dto.getMemberName());
                member.setAge(dto.getAge());
                member.setRelation(dto.getRelation());
                member.setMobile(dto.getMobile());
                owner.addFamilyMember(member);
            }
        }

        return toResponse(flatOwnerRepository.save(owner));
    }

    public FlatOwnerResponse getById(Long id) {
        return flatOwnerRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Flat owner not found"));
    }

    public PageResponse<FlatOwnerResponse> getAll(int page, int size, String search) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<FlatOwner> result;

        if (search != null && !search.isBlank()) {
            result = flatOwnerRepository
                    .findByOwnerNameContainingIgnoreCaseOrFlatNumberContainingIgnoreCaseOrMobileContainingIgnoreCase(
                            search, search, search, pageable);
        } else {
            result = flatOwnerRepository.findAll(pageable);
        }

        List<FlatOwnerResponse> content = result.getContent().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());

        return new PageResponse<>(content, result.getNumber(), result.getSize(),
                result.getTotalElements(), result.getTotalPages());
    }

    @Transactional
    public void delete(Long id) {
        if (!flatOwnerRepository.existsById(id)) {
            throw new ResourceNotFoundException("Flat owner not found");
        }
        flatOwnerRepository.deleteById(id);
    }

    public FlatOwnerResponse regenerateCredentials(Long id) {
        FlatOwner owner = flatOwnerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Flat owner not found"));

        String plainPassword = generatePassword();
        owner.setPassword(passwordEncoder.encode(plainPassword));
        FlatOwner saved = flatOwnerRepository.save(owner);

        FlatOwnerResponse response = toResponse(saved);
        response.setPlainPassword(plainPassword);
        return response;
    }

    private void mapRequestToEntity(FlatOwnerRequest request, FlatOwner owner) {
        owner.setFlatNumber(request.getFlatNumber());
        owner.setOwnerName(request.getOwnerName());
        owner.setMobile(request.getMobile());
        owner.setEmail(request.getEmail());
        owner.setFlatType(request.getFlatType());
        owner.setAddress(request.getAddress());
        owner.setNumberOfPeople(request.getNumberOfPeople());
        if (request.getProfilePhoto() != null) {
            owner.setProfilePhoto(request.getProfilePhoto());
        }
        if (request.getMonthlyMaintenanceAmount() != null) {
            owner.setMonthlyMaintenanceAmount(request.getMonthlyMaintenanceAmount());
        }
    }

    private String generateLoginId(String flatNumber) {
        String base = "PG" + flatNumber.replaceAll("[^a-zA-Z0-9]", "");
        String loginId = base;
        int counter = 1;
        while (flatOwnerRepository.existsByLoginId(loginId)) {
            loginId = base + counter++;
        }
        return loginId;
    }

    private String generatePassword() {
        String chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 8; i++) {
            sb.append(chars.charAt(random.nextInt(chars.length())));
        }
        return sb.toString();
    }

    private FlatOwnerResponse toResponse(FlatOwner owner) {
        FlatOwnerResponse response = new FlatOwnerResponse();
        response.setId(owner.getId());
        response.setFlatNumber(owner.getFlatNumber());
        response.setOwnerName(owner.getOwnerName());
        response.setMobile(owner.getMobile());
        response.setEmail(owner.getEmail());
        response.setLoginId(owner.getLoginId());
        response.setFlatType(owner.getFlatType());
        response.setAddress(owner.getAddress());
        response.setNumberOfPeople(owner.getNumberOfPeople());
        response.setProfilePhoto(owner.getProfilePhoto());
        response.setMonthlyMaintenanceAmount(owner.getMonthlyMaintenanceAmount());
        response.setCreatedAt(owner.getCreatedAt());

        if (owner.getFamilyMembers() != null) {
            response.setFamilyMembers(owner.getFamilyMembers().stream().map(m -> {
                FamilyMemberDto dto = new FamilyMemberDto();
                dto.setId(m.getId());
                dto.setMemberName(m.getMemberName());
                dto.setAge(m.getAge());
                dto.setRelation(m.getRelation());
                dto.setMobile(m.getMobile());
                return dto;
            }).collect(Collectors.toList()));
        }
        return response;
    }
}
