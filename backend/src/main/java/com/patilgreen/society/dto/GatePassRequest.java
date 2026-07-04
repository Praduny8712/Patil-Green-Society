package com.patilgreen.society.dto;

import jakarta.validation.constraints.NotBlank;

public class GatePassRequest {

    @NotBlank(message = "Flat number is required")
    private String flatNumber;

    @NotBlank(message = "Guest name is required")
    private String guestName;

    private String guestMobile;

    private String note;

    private String guestPhoto;

    public String getFlatNumber() { return flatNumber; }
    public void setFlatNumber(String flatNumber) { this.flatNumber = flatNumber; }
    public String getGuestName() { return guestName; }
    public void setGuestName(String guestName) { this.guestName = guestName; }
    public String getGuestMobile() { return guestMobile; }
    public void setGuestMobile(String guestMobile) { this.guestMobile = guestMobile; }
    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
    public String getGuestPhoto() { return guestPhoto; }
    public void setGuestPhoto(String guestPhoto) { this.guestPhoto = guestPhoto; }
}
