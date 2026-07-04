package com.patilgreen.society.controller;

import com.patilgreen.society.dto.ApiResponse;
import com.patilgreen.society.dto.CreateMonthlyBillRequest;
import com.patilgreen.society.dto.FlatOwnerRequest;
import com.patilgreen.society.service.FlatOwnerService;
import com.patilgreen.society.service.MaintenanceBillService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/flat-owners")
public class AdminFlatOwnerController {

    private final FlatOwnerService flatOwnerService;
    private final MaintenanceBillService billService;

    public AdminFlatOwnerController(FlatOwnerService flatOwnerService, MaintenanceBillService billService) {
        this.flatOwnerService = flatOwnerService;
        this.billService = billService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse> create(@Valid @RequestBody FlatOwnerRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Flat owner created", flatOwnerService.create(request)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse> update(@PathVariable Long id, @Valid @RequestBody FlatOwnerRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Flat owner updated", flatOwnerService.update(id, request)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Flat owner fetched", flatOwnerService.getById(id)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(ApiResponse.success("Flat owners fetched",
                flatOwnerService.getAll(page, size, search)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> delete(@PathVariable Long id) {
        flatOwnerService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Flat owner deleted"));
    }

    @PostMapping("/{id}/regenerate-password")
    public ResponseEntity<ApiResponse> regeneratePassword(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Password regenerated",
                flatOwnerService.regenerateCredentials(id)));
    }

    @GetMapping("/{id}/maintenance-report")
    public ResponseEntity<ApiResponse> getMaintenanceReport(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Maintenance report fetched",
                billService.getMonthlyReportByOwnerId(id)));
    }

    @PostMapping("/{id}/maintenance-bill")
    public ResponseEntity<ApiResponse> createMaintenanceBill(@PathVariable Long id,
                                                              @Valid @RequestBody CreateMonthlyBillRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Monthly bill created",
                billService.createMonthlyBillForOwner(id, request)));
    }
}
