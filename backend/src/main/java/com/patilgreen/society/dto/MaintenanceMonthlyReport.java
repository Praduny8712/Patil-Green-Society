package com.patilgreen.society.dto;

import java.math.BigDecimal;
import java.util.List;

public class MaintenanceMonthlyReport {

    private String billMonth;
    private String monthLabel;
    private int totalBills;
    private int paidBills;
    private int pendingBills;
    private BigDecimal totalAmount;
    private BigDecimal paidAmount;
    private BigDecimal pendingAmount;
    private List<MaintenanceBillResponse> bills;

    public String getBillMonth() { return billMonth; }
    public void setBillMonth(String billMonth) { this.billMonth = billMonth; }
    public String getMonthLabel() { return monthLabel; }
    public void setMonthLabel(String monthLabel) { this.monthLabel = monthLabel; }
    public int getTotalBills() { return totalBills; }
    public void setTotalBills(int totalBills) { this.totalBills = totalBills; }
    public int getPaidBills() { return paidBills; }
    public void setPaidBills(int paidBills) { this.paidBills = paidBills; }
    public int getPendingBills() { return pendingBills; }
    public void setPendingBills(int pendingBills) { this.pendingBills = pendingBills; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }
    public BigDecimal getPaidAmount() { return paidAmount; }
    public void setPaidAmount(BigDecimal paidAmount) { this.paidAmount = paidAmount; }
    public BigDecimal getPendingAmount() { return pendingAmount; }
    public void setPendingAmount(BigDecimal pendingAmount) { this.pendingAmount = pendingAmount; }
    public List<MaintenanceBillResponse> getBills() { return bills; }
    public void setBills(List<MaintenanceBillResponse> bills) { this.bills = bills; }
}
