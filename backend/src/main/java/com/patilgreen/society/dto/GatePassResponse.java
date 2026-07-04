package com.patilgreen.society.dto;

import com.patilgreen.society.enums.GatePassStatus;
import java.time.LocalDateTime;

public class GatePassResponse {

    private Long id;
    private Long flatOwnerId;
    private String flatNumber;
    private String ownerName;
    private String ownerMobile;
    private Long guardId;
    private String guardName;
    private String guestName;
    private String guestMobile;
    private String note;
    private String guestPhoto;
    private LocalDateTime inTime;
    private LocalDateTime outTime;
    private GatePassStatus status;
    private LocalDateTime ownerApprovedAt;
    private LocalDateTime createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getFlatOwnerId() { return flatOwnerId; }
    public void setFlatOwnerId(Long flatOwnerId) { this.flatOwnerId = flatOwnerId; }
    public String getFlatNumber() { return flatNumber; }
    public void setFlatNumber(String flatNumber) { this.flatNumber = flatNumber; }
    public String getOwnerName() { return ownerName; }
    public void setOwnerName(String ownerName) { this.ownerName = ownerName; }
    public String getOwnerMobile() { return ownerMobile; }
    public void setOwnerMobile(String ownerMobile) { this.ownerMobile = ownerMobile; }
    public Long getGuardId() { return guardId; }
    public void setGuardId(Long guardId) { this.guardId = guardId; }
    public String getGuardName() { return guardName; }
    public void setGuardName(String guardName) { this.guardName = guardName; }
    public String getGuestName() { return guestName; }
    public void setGuestName(String guestName) { this.guestName = guestName; }
    public String getGuestMobile() { return guestMobile; }
    public void setGuestMobile(String guestMobile) { this.guestMobile = guestMobile; }
    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
    public String getGuestPhoto() { return guestPhoto; }
    public void setGuestPhoto(String guestPhoto) { this.guestPhoto = guestPhoto; }
    public LocalDateTime getInTime() { return inTime; }
    public void setInTime(LocalDateTime inTime) { this.inTime = inTime; }
    public LocalDateTime getOutTime() { return outTime; }
    public void setOutTime(LocalDateTime outTime) { this.outTime = outTime; }
    public GatePassStatus getStatus() { return status; }
    public void setStatus(GatePassStatus status) { this.status = status; }
    public LocalDateTime getOwnerApprovedAt() { return ownerApprovedAt; }
    public void setOwnerApprovedAt(LocalDateTime ownerApprovedAt) { this.ownerApprovedAt = ownerApprovedAt; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
