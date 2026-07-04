package com.patilgreen.society.service;

import com.patilgreen.society.dto.MeetingRequest;
import com.patilgreen.society.dto.MeetingResponse;
import com.patilgreen.society.entity.Meeting;
import com.patilgreen.society.exception.ResourceNotFoundException;
import com.patilgreen.society.repository.MeetingRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MeetingService {

    private final MeetingRepository meetingRepository;

    public MeetingService(MeetingRepository meetingRepository) {
        this.meetingRepository = meetingRepository;
    }

    public MeetingResponse create(MeetingRequest request) {
        Meeting meeting = new Meeting();
        mapRequest(meeting, request);
        return toResponse(meetingRepository.save(meeting));
    }

    public MeetingResponse update(Long id, MeetingRequest request) {
        Meeting meeting = meetingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Meeting not found"));
        mapRequest(meeting, request);
        return toResponse(meetingRepository.save(meeting));
    }

    public MeetingResponse getById(Long id) {
        return meetingRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Meeting not found"));
    }

    public List<MeetingResponse> getAll() {
        return meetingRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<MeetingResponse> getLatest() {
        return meetingRepository.findTop5ByOrderByDateDescTimeDesc().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public void delete(Long id) {
        if (!meetingRepository.existsById(id)) {
            throw new ResourceNotFoundException("Meeting not found");
        }
        meetingRepository.deleteById(id);
    }

    private void mapRequest(Meeting meeting, MeetingRequest request) {
        meeting.setTitle(request.getTitle());
        meeting.setDate(request.getDate());
        meeting.setTime(request.getTime());
        meeting.setLocation(request.getLocation());
        meeting.setAgenda(request.getAgenda());
        meeting.setDescription(request.getDescription());
    }

    private MeetingResponse toResponse(Meeting meeting) {
        MeetingResponse response = new MeetingResponse();
        response.setId(meeting.getId());
        response.setTitle(meeting.getTitle());
        response.setDate(meeting.getDate());
        response.setTime(meeting.getTime());
        response.setLocation(meeting.getLocation());
        response.setAgenda(meeting.getAgenda());
        response.setDescription(meeting.getDescription());
        response.setCreatedAt(meeting.getCreatedAt());
        return response;
    }
}
