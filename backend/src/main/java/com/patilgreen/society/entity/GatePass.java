package com.patilgreen.society.entity;

import com.patilgreen.society.enums.GatePassStatus;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "gate_passes")
public class GatePass {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "flat_owner_id", nullable = false)
    private FlatOwner flatOwner;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "guard_id", nullable = false)
    private Guard guard;

    @Column(name = "guest_name", nullable = false)
    private String guestName;

    @Column(name = "guest_mobile")
    private String guestMobile;

    @Column(columnDefinition = "TEXT")
    private String note;

    @Column(name = "guest_photo")
    private String guestPhoto;

    @Column(name = "in_time")
    private LocalDateTime inTime;

    @Column(name = "out_time")
    private LocalDateTime outTime;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private GatePassStatus status = GatePassStatus.PENDING_OWNER_APPROVAL;

    @Column(name = "owner_approved_at")
    private LocalDateTime ownerApprovedAt;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public FlatOwner getFlatOwner() { return flatOwner; }
    public void setFlatOwner(FlatOwner flatOwner) { this.flatOwner = flatOwner; }
    public Guard getGuard() { return guard; }
    public void setGuard(Guard guard) { this.guard = guard; }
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
