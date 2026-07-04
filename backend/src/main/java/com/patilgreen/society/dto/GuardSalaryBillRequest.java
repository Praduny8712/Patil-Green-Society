package com.patilgreen.society.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public class GuardSalaryBillRequest {

    @NotNull(message = "Guard ID is required")
    private Long guardId;

    @NotBlank(message = "Bill month is required")
    private String billMonth;

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be positive")
    private BigDecimal amount;

    public Long getGuardId() { return guardId; }
    public void setGuardId(Long guardId) { this.guardId = guardId; }
    public String getBillMonth() { return billMonth; }
    public void setBillMonth(String billMonth) { this.billMonth = billMonth; }
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
}
