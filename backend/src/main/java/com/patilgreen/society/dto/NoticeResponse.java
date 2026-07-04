package com.patilgreen.society.dto;

import com.patilgreen.society.enums.NoticeType;
import java.time.LocalDateTime;

public class NoticeResponse {

    private Long id;
    private String title;
    private String content;
    private NoticeType noticeType;
    private LocalDateTime createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public NoticeType getNoticeType() { return noticeType; }
    public void setNoticeType(NoticeType noticeType) { this.noticeType = noticeType; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
