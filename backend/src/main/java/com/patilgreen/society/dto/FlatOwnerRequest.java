package com.patilgreen.society.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class FlatOwnerRequest {

    @NotBlank(message = "Flat number is required")
    private String flatNumber;

    @NotBlank(message = "Owner name is required")
    private String ownerName;

    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Mobile must be 10 digits")
    private String mobile;

    @Email(message = "Invalid email format")
    private String email;

    private String password;

    @NotBlank(message = "Flat type is required")
    private String flatType;

    private String address;

    @Min(value = 1, message = "Number of people must be at least 1")
    private Integer numberOfPeople;

    private String profilePhoto;

    @DecimalMin(value = "0", message = "Amount must be positive")
    private BigDecimal monthlyMaintenanceAmount;

    @Valid
    private List<FamilyMemberDto> familyMembers = new ArrayList<>();

    public String getFlatNumber() { return flatNumber; }
    public void setFlatNumber(String flatNumber) { this.flatNumber = flatNumber; }
    public String getOwnerName() { return ownerName; }
    public void setOwnerName(String ownerName) { this.ownerName = ownerName; }
    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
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
}
