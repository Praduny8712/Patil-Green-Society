package com.patilgreen.society.service;

import com.patilgreen.society.dto.NoticeRequest;
import com.patilgreen.society.dto.NoticeResponse;
import com.patilgreen.society.entity.Notice;
import com.patilgreen.society.exception.ResourceNotFoundException;
import com.patilgreen.society.repository.NoticeRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class NoticeService {

    private final NoticeRepository noticeRepository;

    public NoticeService(NoticeRepository noticeRepository) {
        this.noticeRepository = noticeRepository;
    }

    public NoticeResponse create(NoticeRequest request) {
        Notice notice = new Notice();
        mapRequest(notice, request);
        return toResponse(noticeRepository.save(notice));
    }

    public NoticeResponse update(Long id, NoticeRequest request) {
        Notice notice = noticeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notice not found"));
        mapRequest(notice, request);
        return toResponse(noticeRepository.save(notice));
    }

    public NoticeResponse getById(Long id) {
        return noticeRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Notice not found"));
    }

    public List<NoticeResponse> getAll() {
        return noticeRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<NoticeResponse> getLatest() {
        return noticeRepository.findTop10ByOrderByCreatedAtDesc().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public void delete(Long id) {
        if (!noticeRepository.existsById(id)) {
            throw new ResourceNotFoundException("Notice not found");
        }
        noticeRepository.deleteById(id);
    }

    private void mapRequest(Notice notice, NoticeRequest request) {
        notice.setTitle(request.getTitle());
        notice.setContent(request.getContent());
        notice.setNoticeType(request.getNoticeType());
    }

    private NoticeResponse toResponse(Notice notice) {
        NoticeResponse response = new NoticeResponse();
        response.setId(notice.getId());
        response.setTitle(notice.getTitle());
        response.setContent(notice.getContent());
        response.setNoticeType(notice.getNoticeType());
        response.setCreatedAt(notice.getCreatedAt());
        return response;
    }
}
