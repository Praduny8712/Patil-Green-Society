package com.patilgreen.society.controller;

import com.patilgreen.society.dto.ApiResponse;
import com.patilgreen.society.service.EventService;
import com.patilgreen.society.service.MeetingService;
import com.patilgreen.society.service.NoticeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/public")
public class PublicController {

    private final EventService eventService;
    private final NoticeService noticeService;
    private final MeetingService meetingService;

    public PublicController(EventService eventService, NoticeService noticeService,
                            MeetingService meetingService) {
        this.eventService = eventService;
        this.noticeService = noticeService;
        this.meetingService = meetingService;
    }

    @GetMapping("/homepage")
    public ResponseEntity<ApiResponse> getHomepageData() {
        Map<String, Object> data = new HashMap<>();
        data.put("societyName", "Patil Green Society Pune Baner");
        data.put("location", "Pune, Baner");
        data.put("upcomingEvents", eventService.getUpcoming());
        data.put("notices", noticeService.getLatest());
        data.put("latestMeetings", meetingService.getLatest());
        data.put("contact", Map.of(
                "phone", "+91 98765 43210",
                "email", "info@patilgreen.com",
                "address", "Patil Green Society, Baner Road, Pune - 411045"
        ));
        return ResponseEntity.ok(ApiResponse.success("Homepage data fetched", data));
    }

    @GetMapping("/events")
    public ResponseEntity<ApiResponse> getUpcomingEvents() {
        return ResponseEntity.ok(ApiResponse.success("Events fetched", eventService.getUpcoming()));
    }

    @GetMapping("/notices")
    public ResponseEntity<ApiResponse> getNotices() {
        return ResponseEntity.ok(ApiResponse.success("Notices fetched", noticeService.getLatest()));
    }

    @GetMapping("/meetings")
    public ResponseEntity<ApiResponse> getMeetings() {
        return ResponseEntity.ok(ApiResponse.success("Meetings fetched", meetingService.getLatest()));
    }
}
