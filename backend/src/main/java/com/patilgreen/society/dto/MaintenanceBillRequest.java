package com.patilgreen.society.dto;

import com.patilgreen.society.enums.PaymentStatus;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public class MaintenanceBillRequest {

    @NotBlank(message = "Flat number is required")
    private String flatNumber;

    @NotBlank(message = "Owner name is required")
    private String ownerName;

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be greater than 0")
    private BigDecimal amount;

    @NotNull(message = "Due date is required")
    private LocalDate dueDate;

    private PaymentStatus paymentStatus;

    private Long flatOwnerId;

    public String getFlatNumber() { return flatNumber; }
    public void setFlatNumber(String flatNumber) { this.flatNumber = flatNumber; }
    public String getOwnerName() { return ownerName; }
    public void setOwnerName(String ownerName) { this.ownerName = ownerName; }
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }
    public PaymentStatus getPaymentStatus() { return paymentStatus; }
    public void setPaymentStatus(PaymentStatus paymentStatus) { this.paymentStatus = paymentStatus; }
    public Long getFlatOwnerId() { return flatOwnerId; }
    public void setFlatOwnerId(Long flatOwnerId) { this.flatOwnerId = flatOwnerId; }
}
