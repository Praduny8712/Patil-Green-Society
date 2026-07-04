package com.patilgreen.society.service;

import com.patilgreen.society.dto.GatePassRequest;
import com.patilgreen.society.dto.GatePassResponse;
import com.patilgreen.society.entity.FlatOwner;
import com.patilgreen.society.entity.GatePass;
import com.patilgreen.society.entity.Guard;
import com.patilgreen.society.enums.GatePassStatus;
import com.patilgreen.society.exception.BadRequestException;
import com.patilgreen.society.exception.ResourceNotFoundException;
import com.patilgreen.society.repository.FlatOwnerRepository;
import com.patilgreen.society.repository.GatePassRepository;
import com.patilgreen.society.repository.GuardRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class GatePassService {

    private final GatePassRepository gatePassRepository;
    private final FlatOwnerRepository flatOwnerRepository;
    private final GuardRepository guardRepository;

    public GatePassService(GatePassRepository gatePassRepository,
                           FlatOwnerRepository flatOwnerRepository,
                           GuardRepository guardRepository) {
        this.gatePassRepository = gatePassRepository;
        this.flatOwnerRepository = flatOwnerRepository;
        this.guardRepository = guardRepository;
    }

    @Transactional
    public GatePassResponse create(Long guardId, GatePassRequest request) {
        Guard guard = guardRepository.findById(guardId)
                .orElseThrow(() -> new ResourceNotFoundException("Guard not found"));
        FlatOwner owner = flatOwnerRepository.findByFlatNumber(request.getFlatNumber())
                .orElseThrow(() -> new ResourceNotFoundException("Flat number not found"));

        GatePass pass = new GatePass();
        pass.setGuard(guard);
        pass.setFlatOwner(owner);
        pass.setGuestName(request.getGuestName());
        pass.setGuestMobile(request.getGuestMobile());
        pass.setNote(request.getNote());
        pass.setGuestPhoto(request.getGuestPhoto());
        pass.setStatus(GatePassStatus.PENDING_OWNER_APPROVAL);

        return toResponse(gatePassRepository.save(pass));
    }

    @Transactional
    public GatePassResponse ownerApprove(Long ownerId, Long passId, boolean approve) {
        GatePass pass = gatePassRepository.findById(passId)
                .orElseThrow(() -> new ResourceNotFoundException("Gate pass not found"));

        if (!pass.getFlatOwner().getId().equals(ownerId)) {
            throw new BadRequestException("Not authorized");
        }
        if (pass.getStatus() != GatePassStatus.PENDING_OWNER_APPROVAL) {
            throw new BadRequestException("Gate pass already processed");
        }

        if (approve) {
            pass.setStatus(GatePassStatus.CHECKED_IN);
            pass.setInTime(LocalDateTime.now());
            pass.setOwnerApprovedAt(LocalDateTime.now());
        } else {
            pass.setStatus(GatePassStatus.REJECTED);
        }
        return toResponse(gatePassRepository.save(pass));
    }

    @Transactional
    public GatePassResponse checkout(Long guardId, Long passId) {
        GatePass pass = gatePassRepository.findById(passId)
                .orElseThrow(() -> new ResourceNotFoundException("Gate pass not found"));

        if (!pass.getGuard().getId().equals(guardId)) {
            throw new BadRequestException("Not authorized");
        }
        if (pass.getStatus() != GatePassStatus.CHECKED_IN && pass.getStatus() != GatePassStatus.APPROVED) {
            throw new BadRequestException("Guest not checked in");
        }

        pass.setStatus(GatePassStatus.CHECKED_OUT);
        pass.setOutTime(LocalDateTime.now());
        return toResponse(gatePassRepository.save(pass));
    }

    public List<GatePassResponse> getByOwnerId(Long ownerId) {
        return gatePassRepository.findByFlatOwnerIdOrderByCreatedAtDesc(ownerId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<GatePassResponse> getPendingByOwnerId(Long ownerId) {
        return gatePassRepository.findByFlatOwnerIdAndStatus(ownerId, GatePassStatus.PENDING_OWNER_APPROVAL)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<GatePassResponse> getByGuardId(Long guardId) {
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        return gatePassRepository.findByGuardIdAndCreatedAtAfterOrderByCreatedAtDesc(guardId, startOfDay)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<GatePassResponse> getAll() {
        return gatePassRepository.findAllByOrderByCreatedAtDesc()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    private GatePassResponse toResponse(GatePass pass) {
        GatePassResponse r = new GatePassResponse();
        r.setId(pass.getId());
        r.setFlatOwnerId(pass.getFlatOwner().getId());
        r.setFlatNumber(pass.getFlatOwner().getFlatNumber());
        r.setOwnerName(pass.getFlatOwner().getOwnerName());
        r.setOwnerMobile(pass.getFlatOwner().getMobile());
        r.setGuardId(pass.getGuard().getId());
        r.setGuardName(pass.getGuard().getName());
        r.setGuestName(pass.getGuestName());
        r.setGuestMobile(pass.getGuestMobile());
        r.setNote(pass.getNote());
        r.setGuestPhoto(pass.getGuestPhoto());
        r.setInTime(pass.getInTime());
        r.setOutTime(pass.getOutTime());
        r.setStatus(pass.getStatus());
        r.setOwnerApprovedAt(pass.getOwnerApprovedAt());
        r.setCreatedAt(pass.getCreatedAt());
        return r;
    }
}
