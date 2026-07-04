package com.patilgreen.society.controller;

import com.patilgreen.society.dto.ApiResponse;
import com.patilgreen.society.dto.ComplaintRequest;
import com.patilgreen.society.dto.PayBillRequest;
import com.patilgreen.society.service.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/owner")
public class OwnerController {

    private final FlatOwnerService flatOwnerService;
    private final MaintenanceBillService billService;
    private final EventService eventService;
    private final MeetingService meetingService;
    private final NoticeService noticeService;
    private final ComplaintService complaintService;
    private final GatePassService gatePassService;

    public OwnerController(FlatOwnerService flatOwnerService, MaintenanceBillService billService,
                           EventService eventService, MeetingService meetingService,
                           NoticeService noticeService, ComplaintService complaintService,
                           GatePassService gatePassService) {
        this.flatOwnerService = flatOwnerService;
        this.billService = billService;
        this.eventService = eventService;
        this.meetingService = meetingService;
        this.noticeService = noticeService;
        this.complaintService = complaintService;
        this.gatePassService = gatePassService;
    }

    private Long getOwnerId(HttpServletRequest request) {
        return (Long) request.getAttribute("userId");
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse> getProfile(HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Profile fetched",
                flatOwnerService.getById(getOwnerId(request))));
    }

    @GetMapping("/bills")
    public ResponseEntity<ApiResponse> getBills(HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Bills fetched",
                billService.getByOwnerId(getOwnerId(request))));
    }

    @GetMapping("/bills/monthly-report")
    public ResponseEntity<ApiResponse> getMonthlyReport(HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Monthly report fetched",
                billService.getMonthlyReportByOwnerId(getOwnerId(request))));
    }

    @PostMapping("/bills/{id}/pay")
    public ResponseEntity<ApiResponse> payBill(HttpServletRequest request,
                                                @PathVariable Long id,
                                                @Valid @RequestBody PayBillRequest payRequest) {
        return ResponseEntity.ok(ApiResponse.success("Payment successful",
                billService.payBill(getOwnerId(request), id, payRequest)));
    }

    @GetMapping("/events")
    public ResponseEntity<ApiResponse> getEvents() {
        return ResponseEntity.ok(ApiResponse.success("Events fetched", eventService.getUpcoming()));
    }

    @GetMapping("/meetings")
    public ResponseEntity<ApiResponse> getMeetings() {
        return ResponseEntity.ok(ApiResponse.success("Meetings fetched", meetingService.getAll()));
    }

    @GetMapping("/notices")
    public ResponseEntity<ApiResponse> getNotices() {
        return ResponseEntity.ok(ApiResponse.success("Notices fetched", noticeService.getAll()));
    }

    @GetMapping("/complaints")
    public ResponseEntity<ApiResponse> getComplaints(HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Complaints fetched",
                complaintService.getByOwnerId(getOwnerId(request))));
    }

    @PostMapping("/complaints")
    public ResponseEntity<ApiResponse> submitComplaint(HttpServletRequest request,
                                                        @Valid @RequestBody ComplaintRequest complaintRequest) {
        return ResponseEntity.ok(ApiResponse.success("Complaint submitted",
                complaintService.create(getOwnerId(request), complaintRequest)));
    }

    @GetMapping("/gate-passes")
    public ResponseEntity<ApiResponse> getGatePasses(HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Gate passes fetched",
                gatePassService.getByOwnerId(getOwnerId(request))));
    }

    @GetMapping("/gate-passes/pending")
    public ResponseEntity<ApiResponse> getPendingGatePasses(HttpServletRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Pending gate passes",
                gatePassService.getPendingByOwnerId(getOwnerId(request))));
    }

    @PostMapping("/gate-passes/{id}/approve")
    public ResponseEntity<ApiResponse> approveGatePass(HttpServletRequest request, @PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Guest approved",
                gatePassService.ownerApprove(getOwnerId(request), id, true)));
    }

    @PostMapping("/gate-passes/{id}/reject")
    public ResponseEntity<ApiResponse> rejectGatePass(HttpServletRequest request, @PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Guest rejected",
                gatePassService.ownerApprove(getOwnerId(request), id, false)));
    }
}
