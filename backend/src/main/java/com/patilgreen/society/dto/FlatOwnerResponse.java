package com.patilgreen.society.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class FlatOwnerResponse {

    private Long id;
    private String flatNumber;
    private String ownerName;
    private String mobile;
    private String email;
    private String loginId;
    private String plainPassword;
    private String flatType;
    private String address;
    private Integer numberOfPeople;
    private String profilePhoto;
    private BigDecimal monthlyMaintenanceAmount;
    private List<FamilyMemberDto> familyMembers;
    private LocalDateTime createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFlatNumber() { return flatNumber; }
    public void setFlatNumber(String flatNumber) { this.flatNumber = flatNumber; }
    public String getOwnerName() { return ownerName; }
    public void setOwnerName(String ownerName) { this.ownerName = ownerName; }
    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getLoginId() { return loginId; }
    public void setLoginId(String loginId) { this.loginId = loginId; }
    public String getPlainPassword() { return plainPassword; }
    public void setPlainPassword(String plainPassword) { this.plainPassword = plainPassword; }
    public String getFlatType() { return flatType; }
    public void setFlatType(String flatType) { this.flatType = flatType; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public Integer getNumberOfPeople() { return numberOfPeople; }
    public void setNumberOfPeople(Integer numberOfPeople) { this.numberOfPeople = numberOfPeople; }
    public String getProfilePhoto() { return profilePhoto; }
    public void setProfilePhoto(String profilePhoto) { this.profilePhoto = profilePhoto; }
    public BigDecimal getMonthlyMaintenanceAmount() { return monthlyMaintenanceAmount; }
    public void setMonthlyMaintenanceAmount(BigDecimal monthlyMaintenanceAmount) { this.monthlyMaintenanceAmount = monthlyMaintenanceAmount; }
    public List<FamilyMemberDto> getFamilyMembers() { return familyMembers; }
    public void setFamilyMembers(List<FamilyMemberDto> familyMembers) { this.familyMembers = familyMembers; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
