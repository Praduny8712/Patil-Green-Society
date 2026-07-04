package com.patilgreen.society.controller;

import com.patilgreen.society.dto.*;
import com.patilgreen.society.service.GuardSalaryBillService;
import com.patilgreen.society.service.GuardService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/guards")
public class AdminGuardController {

    private final GuardService guardService;
    private final GuardSalaryBillService salaryBillService;

    public AdminGuardController(GuardService guardService, GuardSalaryBillService salaryBillService) {
        this.guardService = guardService;
        this.salaryBillService = salaryBillService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse> create(@Valid @RequestBody GuardRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Guard created", guardService.create(request)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse> update(@PathVariable Long id, @Valid @RequestBody GuardRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Guard updated", guardService.update(id, request)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse> getAll() {
        return ResponseEntity.ok(ApiResponse.success("Guards fetched", guardService.getAll()));
    }

    @GetMapping("/salary-bills")
    public ResponseEntity<ApiResponse> getSalaryBills() {
        return ResponseEntity.ok(ApiResponse.success("Salary bills fetched", salaryBillService.getAll()));
    }

    @PostMapping("/salary-bills")
    public ResponseEntity<ApiResponse> createSalaryBill(@Valid @RequestBody GuardSalaryBillRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Salary bill created", salaryBillService.create(request)));
    }

    @PatchMapping("/salary-bills/{id}/paid")
    public ResponseEntity<ApiResponse> markSalaryPaid(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Salary marked paid", salaryBillService.markPaid(id)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Guard fetched", guardService.getById(id)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> delete(@PathVariable Long id) {
        guardService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Guard deleted"));
    }

    @PostMapping("/{id}/regenerate-password")
    public ResponseEntity<ApiResponse> regeneratePassword(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Password regenerated", guardService.regeneratePassword(id)));
    }
}
