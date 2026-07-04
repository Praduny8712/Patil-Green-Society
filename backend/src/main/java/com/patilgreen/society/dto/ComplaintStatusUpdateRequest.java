package com.patilgreen.society.dto;

import com.patilgreen.society.enums.ComplaintStatus;

public class ComplaintStatusUpdateRequest {

    private ComplaintStatus status;
    private String adminRemarks;

    public ComplaintStatus getStatus() { return status; }
    public void setStatus(ComplaintStatus status) { this.status = status; }
    public String getAdminRemarks() { return adminRemarks; }
    public void setAdminRemarks(String adminRemarks) { this.adminRemarks = adminRemarks; }
}
