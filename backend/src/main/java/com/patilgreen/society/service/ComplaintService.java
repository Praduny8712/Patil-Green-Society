package com.patilgreen.society.service;

import com.patilgreen.society.dto.*;
import com.patilgreen.society.entity.Complaint;
import com.patilgreen.society.entity.FlatOwner;
import com.patilgreen.society.enums.ComplaintStatus;
import com.patilgreen.society.exception.BadRequestException;
import com.patilgreen.society.exception.ResourceNotFoundException;
import com.patilgreen.society.repository.ComplaintRepository;
import com.patilgreen.society.repository.FlatOwnerRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final FlatOwnerRepository flatOwnerRepository;

    public ComplaintService(ComplaintRepository complaintRepository,
                            FlatOwnerRepository flatOwnerRepository) {
        this.complaintRepository = complaintRepository;
        this.flatOwnerRepository = flatOwnerRepository;
    }

    public ComplaintResponse create(Long ownerId, ComplaintRequest request) {
        FlatOwner owner = flatOwnerRepository.findById(ownerId)
                .orElseThrow(() -> new ResourceNotFoundException("Flat owner not found"));

        Complaint complaint = new Complaint();
        complaint.setFlatOwner(owner);
        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setStatus(ComplaintStatus.PENDING);

        return toResponse(complaintRepository.save(complaint));
    }

    public ComplaintResponse updateStatus(Long id, ComplaintStatusUpdateRequest request) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));

        if (request.getStatus() == null) {
            throw new BadRequestException("Status is required");
        }

        complaint.setStatus(request.getStatus());
        complaint.setAdminRemarks(request.getAdminRemarks());
        complaint.setUpdatedAt(LocalDateTime.now());

        return toResponse(complaintRepository.save(complaint));
    }

    public ComplaintResponse getById(Long id) {
        return complaintRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));
    }

    public PageResponse<ComplaintResponse> getAll(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<Complaint> result = complaintRepository.findAll(pageable);

        List<ComplaintResponse> content = result.getContent().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());

        return new PageResponse<>(content, result.getNumber(), result.getSize(),
                result.getTotalElements(), result.getTotalPages());
    }

    public List<ComplaintResponse> getByOwnerId(Long ownerId) {
        return complaintRepository.findByFlatOwnerIdOrderByCreatedAtDesc(ownerId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private ComplaintResponse toResponse(Complaint complaint) {
        ComplaintResponse response = new ComplaintResponse();
        response.setId(complaint.getId());
        response.setFlatOwnerId(complaint.getFlatOwner().getId());
        response.setFlatNumber(complaint.getFlatOwner().getFlatNumber());
        response.setOwnerName(complaint.getFlatOwner().getOwnerName());
        response.setTitle(complaint.getTitle());
        response.setDescription(complaint.getDescription());
        response.setStatus(complaint.getStatus());
        response.setAdminRemarks(complaint.getAdminRemarks());
        response.setCreatedAt(complaint.getCreatedAt());
        response.setUpdatedAt(complaint.getUpdatedAt());
        return response;
    }
}
