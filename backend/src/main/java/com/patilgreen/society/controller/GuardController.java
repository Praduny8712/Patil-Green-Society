package com.patilgreen.society.controller;

import com.patilgreen.society.dto.ApiResponse;
import com.patilgreen.society.dto.GatePassRequest;
import com.patilgreen.society.service.GatePassService;
import com.patilgreen.society.service.GuardService;
import com.patilgreen.society.service.GuardSalaryBillService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/guard")
public class GuardController {

    private final GatePassService gatePassService;
    private final GuardService guardService;
    private final GuardSalaryBillService salaryBillService;

    public GuardController(GatePassService gatePassService, GuardService guardService,
                           GuardSalaryBillService salaryBillService) {
        this.gatePassService = gatePassService;
        this.guardService = guardService;
        this.salaryBillService = salaryBillService;
    }

    private Long getGuardId(HttpServletRequest request) {
        return (Long) request.getAttribute("userId");
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse> getProfile(HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Profile fetched",
                guardService.getById(getGuardId(request))));
    }

    @GetMapping("/gate-passes")
    public ResponseEntity<ApiResponse> getTodayPasses(HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Gate passes fetched",
                gatePassService.getByGuardId(getGuardId(request))));
    }

    @PostMapping("/gate-passes")
    public ResponseEntity<ApiResponse> createGatePass(HttpServletRequest request,
                                                       @Valid @RequestBody GatePassRequest gatePassRequest) {
        return ResponseEntity.ok(ApiResponse.success("Gate pass created - waiting owner approval",
                gatePassService.create(getGuardId(request), gatePassRequest)));
    }

    @PostMapping("/gate-passes/{id}/checkout")
    public ResponseEntity<ApiResponse> checkout(HttpServletRequest request, @PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Guest checked out",
                gatePassService.checkout(getGuardId(request), id)));
    }

    @GetMapping("/salary-bills")
    public ResponseEntity<ApiResponse> getSalaryBills(HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Salary bills fetched",
                salaryBillService.getByGuardId(getGuardId(request))));
    }
}
