package com.patilgreen.society.controller;

import com.patilgreen.society.dto.ApiResponse;
import com.patilgreen.society.dto.MaintenanceBillRequest;
import com.patilgreen.society.dto.UpdateBillAmountRequest;
import com.patilgreen.society.service.MaintenanceBillService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/bills")
public class AdminMaintenanceController {

    private final MaintenanceBillService billService;

    public AdminMaintenanceController(MaintenanceBillService billService) {
        this.billService = billService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse> create(@Valid @RequestBody MaintenanceBillRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Bill created", billService.create(request)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse> update(@PathVariable Long id, @Valid @RequestBody MaintenanceBillRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Bill updated", billService.update(id, request)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Bill fetched", billService.getById(id)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(ApiResponse.success("Bills fetched", billService.getAll(page, size, search)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> delete(@PathVariable Long id) {
        billService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Bill deleted"));
    }

    @PatchMapping("/{id}/amount")
    public ResponseEntity<ApiResponse> updateAmount(@PathVariable Long id,
                                                     @Valid @RequestBody UpdateBillAmountRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Amount updated", billService.updateAmountOnly(id, request)));
    }

    @PostMapping("/generate-all")
    public ResponseEntity<ApiResponse> generateAll(@RequestParam String billMonth) {
        return ResponseEntity.ok(ApiResponse.success("Monthly bills generated",
                billService.generateMonthlyBillsForAll(billMonth)));
    }
}
