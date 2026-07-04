package com.patilgreen.society.service;

import com.patilgreen.society.dto.EventRequest;
import com.patilgreen.society.dto.EventResponse;
import com.patilgreen.society.entity.Event;
import com.patilgreen.society.exception.ResourceNotFoundException;
import com.patilgreen.society.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    public EventResponse create(EventRequest request) {
        Event event = new Event();
        mapRequest(event, request);
        return toResponse(eventRepository.save(event));
    }

    public EventResponse update(Long id, EventRequest request) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found"));
        mapRequest(event, request);
        return toResponse(eventRepository.save(event));
    }

    public EventResponse getById(Long id) {
        return eventRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found"));
    }

    public List<EventResponse> getAll() {
        return eventRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<EventResponse> getUpcoming() {
        return eventRepository.findByDateGreaterThanEqualOrderByDateAscTimeAsc(LocalDate.now())
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public void delete(Long id) {
        if (!eventRepository.existsById(id)) {
            throw new ResourceNotFoundException("Event not found");
        }
        eventRepository.deleteById(id);
    }

    private void mapRequest(Event event, EventRequest request) {
        event.setEventName(request.getEventName());
        event.setDate(request.getDate());
        event.setTime(request.getTime());
        event.setLocation(request.getLocation());
        event.setDescription(request.getDescription());
        if (request.getEventImage() != null) {
            event.setEventImage(request.getEventImage());
        }
    }

    private EventResponse toResponse(Event event) {
        EventResponse response = new EventResponse();
        response.setId(event.getId());
        response.setEventName(event.getEventName());
        response.setDate(event.getDate());
        response.setTime(event.getTime());
        response.setLocation(event.getLocation());
        response.setDescription(event.getDescription());
        response.setEventImage(event.getEventImage());
        response.setCreatedAt(event.getCreatedAt());
        return response;
    }
}
