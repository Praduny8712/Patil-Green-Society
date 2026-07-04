package com.patilgreen.society.controller;

import com.patilgreen.society.dto.ApiResponse;
import com.patilgreen.society.dto.MeetingRequest;
import com.patilgreen.society.service.MeetingService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/meetings")
public class AdminMeetingController {

    private final MeetingService meetingService;

    public AdminMeetingController(MeetingService meetingService) {
        this.meetingService = meetingService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse> create(@Valid @RequestBody MeetingRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Meeting created", meetingService.create(request)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse> update(@PathVariable Long id, @Valid @RequestBody MeetingRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Meeting updated", meetingService.update(id, request)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Meeting fetched", meetingService.getById(id)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse> getAll() {
        return ResponseEntity.ok(ApiResponse.success("Meetings fetched", meetingService.getAll()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> delete(@PathVariable Long id) {
        meetingService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Meeting deleted"));
    }
}
