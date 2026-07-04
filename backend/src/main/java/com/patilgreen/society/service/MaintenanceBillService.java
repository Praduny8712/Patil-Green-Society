package com.patilgreen.society.service;

import com.patilgreen.society.dto.*;
import com.patilgreen.society.entity.FlatOwner;
import com.patilgreen.society.entity.MaintenanceBill;
import com.patilgreen.society.enums.PaymentStatus;
import com.patilgreen.society.exception.BadRequestException;
import com.patilgreen.society.exception.ResourceNotFoundException;
import com.patilgreen.society.repository.FlatOwnerRepository;
import com.patilgreen.society.repository.MaintenanceBillRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class MaintenanceBillService {

    private final MaintenanceBillRepository billRepository;
    private final FlatOwnerRepository flatOwnerRepository;

    public MaintenanceBillService(MaintenanceBillRepository billRepository,
                                FlatOwnerRepository flatOwnerRepository) {
        this.billRepository = billRepository;
        this.flatOwnerRepository = flatOwnerRepository;
    }

    public MaintenanceBillResponse create(MaintenanceBillRequest request) {
        MaintenanceBill bill = new MaintenanceBill();
        mapRequest(bill, request);
        return toResponse(billRepository.save(bill));
    }

    public MaintenanceBillResponse update(Long id, MaintenanceBillRequest request) {
        MaintenanceBill bill = billRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bill not found"));
        mapRequest(bill, request);
        return toResponse(billRepository.save(bill));
    }

    public MaintenanceBillResponse getById(Long id) {
        return billRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Bill not found"));
    }

    public PageResponse<MaintenanceBillResponse> getAll(int page, int size, String search) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("dueDate").descending());
        Page<MaintenanceBill> result;

        if (search != null && !search.isBlank()) {
            result = billRepository.findByFlatNumberContainingIgnoreCaseOrOwnerNameContainingIgnoreCase(
                    search, search, pageable);
        } else {
            result = billRepository.findAll(pageable);
        }

        List<MaintenanceBillResponse> content = result.getContent().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());

        return new PageResponse<>(content, result.getNumber(), result.getSize(),
                result.getTotalElements(), result.getTotalPages());
    }

    public List<MaintenanceBillResponse> getByOwnerId(Long ownerId) {
        refreshOverdueBills(ownerId);
        return billRepository.findByFlatOwnerIdOrderByDueDateDesc(ownerId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public MaintenanceBillResponse createMonthlyBillForOwner(Long ownerId, CreateMonthlyBillRequest request) {
        FlatOwner owner = flatOwnerRepository.findById(ownerId)
                .orElseThrow(() -> new ResourceNotFoundException("Flat owner not found"));

        if (billRepository.existsByFlatOwnerIdAndBillMonth(ownerId, request.getBillMonth())) {
            throw new BadRequestException("Bill already exists for " + request.getBillMonth());
        }

        YearMonth ym = YearMonth.parse(request.getBillMonth());
        MaintenanceBill bill = new MaintenanceBill();
        bill.setFlatOwner(owner);
        bill.setFlatNumber(owner.getFlatNumber());
        bill.setOwnerName(owner.getOwnerName());
        bill.setAmount(request.getAmount());
        bill.setDueDate(ym.atDay(1));
        bill.setBillMonth(request.getBillMonth());
        bill.setPaymentStatus(PaymentStatus.PENDING);

        owner.setMonthlyMaintenanceAmount(request.getAmount());
        flatOwnerRepository.save(owner);

        return toResponse(billRepository.save(bill));
    }

    @Transactional
    public MaintenanceBillResponse updateAmountOnly(Long billId, UpdateBillAmountRequest request) {
        MaintenanceBill bill = billRepository.findById(billId)
                .orElseThrow(() -> new ResourceNotFoundException("Bill not found"));

        if (bill.getPaymentStatus() == PaymentStatus.PAID) {
            throw new BadRequestException("Cannot change amount of paid bill");
        }

        bill.setAmount(request.getAmount());
        if (bill.getFlatOwner() != null) {
            bill.getFlatOwner().setMonthlyMaintenanceAmount(request.getAmount());
            flatOwnerRepository.save(bill.getFlatOwner());
        }
        return toResponse(billRepository.save(bill));
    }

    @Transactional
    public List<MaintenanceBillResponse> generateMonthlyBillsForAll(String billMonth) {
        YearMonth ym = YearMonth.parse(billMonth);
        List<FlatOwner> owners = flatOwnerRepository.findAll();
        List<MaintenanceBillResponse> created = new ArrayList<>();

        for (FlatOwner owner : owners) {
            if (billRepository.existsByFlatOwnerIdAndBillMonth(owner.getId(), billMonth)) {
                continue;
            }
            BigDecimal amount = owner.getMonthlyMaintenanceAmount() != null
                    ? owner.getMonthlyMaintenanceAmount() : new BigDecimal("1500");

            MaintenanceBill bill = new MaintenanceBill();
            bill.setFlatOwner(owner);
            bill.setFlatNumber(owner.getFlatNumber());
            bill.setOwnerName(owner.getOwnerName());
            bill.setAmount(amount);
            bill.setDueDate(ym.atDay(1));
            bill.setBillMonth(billMonth);
            bill.setPaymentStatus(PaymentStatus.PENDING);
            created.add(toResponse(billRepository.save(bill)));
        }
        return created;
    }

    private void refreshOverdueBills(Long ownerId) {
        List<MaintenanceBill> bills = billRepository.findByFlatOwnerId(ownerId);
        java.time.LocalDate today = java.time.LocalDate.now();
        for (MaintenanceBill bill : bills) {
            if (bill.getPaymentStatus() == PaymentStatus.PENDING
                    && bill.getDueDate() != null
                    && bill.getDueDate().isBefore(today)) {
                bill.setPaymentStatus(PaymentStatus.OVERDUE);
                billRepository.save(bill);
            }
        }
    }

    public List<MaintenanceMonthlyReport> getMonthlyReportByOwnerId(Long ownerId) {
        List<MaintenanceBillResponse> bills = getByOwnerId(ownerId);
        Map<String, List<MaintenanceBillResponse>> grouped = bills.stream()
                .collect(Collectors.groupingBy(
                        b -> b.getBillMonth() != null ? b.getBillMonth() : deriveBillMonth(b.getDueDate()),
                        LinkedHashMap::new,
                        Collectors.toList()
                ));

        List<MaintenanceMonthlyReport> reports = new ArrayList<>();
        grouped.forEach((month, monthBills) -> {
            MaintenanceMonthlyReport report = new MaintenanceMonthlyReport();
            report.setBillMonth(month);
            report.setMonthLabel(formatMonthLabel(month));
            report.setTotalBills(monthBills.size());
            report.setPaidBills((int) monthBills.stream().filter(b -> b.getPaymentStatus() == PaymentStatus.PAID).count());
            report.setPendingBills(report.getTotalBills() - report.getPaidBills());
            report.setTotalAmount(sumAmounts(monthBills));
            report.setPaidAmount(sumAmounts(monthBills.stream()
                    .filter(b -> b.getPaymentStatus() == PaymentStatus.PAID).collect(Collectors.toList())));
            report.setPendingAmount(sumAmounts(monthBills.stream()
                    .filter(b -> b.getPaymentStatus() != PaymentStatus.PAID).collect(Collectors.toList())));
            report.setBills(monthBills);
            reports.add(report);
        });

        reports.sort((a, b) -> b.getBillMonth().compareTo(a.getBillMonth()));
        return reports;
    }

    @Transactional
    public MaintenanceBillResponse payBill(Long ownerId, Long billId, PayBillRequest request) {
        MaintenanceBill bill = billRepository.findById(billId)
                .orElseThrow(() -> new ResourceNotFoundException("Bill not found"));

        if (bill.getFlatOwner() == null || !bill.getFlatOwner().getId().equals(ownerId)) {
            throw new BadRequestException("You are not authorized to pay this bill");
        }

        if (bill.getPaymentStatus() == PaymentStatus.PAID) {
            throw new BadRequestException("This bill is already paid");
        }

        bill.setPaymentStatus(PaymentStatus.PAID);
        bill.setPaymentMethod(request.getPaymentMethod());
        bill.setPaidAt(LocalDateTime.now());
        bill.setTransactionRef(request.getTransactionRef() != null && !request.getTransactionRef().isBlank()
                ? request.getTransactionRef()
                : generateTransactionRef());

        return toResponse(billRepository.save(bill));
    }

    public void delete(Long id) {
        if (!billRepository.existsById(id)) {
            throw new ResourceNotFoundException("Bill not found");
        }
        billRepository.deleteById(id);
    }

    private void mapRequest(MaintenanceBill bill, MaintenanceBillRequest request) {
        bill.setFlatNumber(request.getFlatNumber());
        bill.setOwnerName(request.getOwnerName());
        bill.setAmount(request.getAmount());
        bill.setDueDate(request.getDueDate());
        bill.setPaymentStatus(request.getPaymentStatus() != null
                ? request.getPaymentStatus() : PaymentStatus.PENDING);
        bill.setBillMonth(deriveBillMonth(request.getDueDate()));

        if (request.getFlatOwnerId() != null) {
            FlatOwner owner = flatOwnerRepository.findById(request.getFlatOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Flat owner not found"));
            bill.setFlatOwner(owner);
        } else {
            flatOwnerRepository.findByFlatNumber(request.getFlatNumber())
                    .ifPresent(bill::setFlatOwner);
        }
    }

    private MaintenanceBillResponse toResponse(MaintenanceBill bill) {
        MaintenanceBillResponse response = new MaintenanceBillResponse();
        response.setId(bill.getId());
        response.setFlatOwnerId(bill.getFlatOwner() != null ? bill.getFlatOwner().getId() : null);
        response.setFlatNumber(bill.getFlatNumber());
        response.setOwnerName(bill.getOwnerName());
        response.setAmount(bill.getAmount());
        response.setDueDate(bill.getDueDate());
        response.setPaymentStatus(bill.getPaymentStatus());
        response.setBillMonth(bill.getBillMonth() != null ? bill.getBillMonth() : deriveBillMonth(bill.getDueDate()));
        response.setPaymentMethod(bill.getPaymentMethod());
        response.setPaidAt(bill.getPaidAt());
        response.setTransactionRef(bill.getTransactionRef());
        response.setCreatedAt(bill.getCreatedAt());
        return response;
    }

    private String deriveBillMonth(java.time.LocalDate dueDate) {
        if (dueDate == null) return YearMonth.now().toString();
        return YearMonth.from(dueDate).toString();
    }

    private String formatMonthLabel(String billMonth) {
        try {
            YearMonth ym = YearMonth.parse(billMonth);
            return ym.format(DateTimeFormatter.ofPattern("MMMM yyyy"));
        } catch (Exception e) {
            return billMonth;
        }
    }

    private BigDecimal sumAmounts(List<MaintenanceBillResponse> bills) {
        return bills.stream()
                .map(MaintenanceBillResponse::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    private String generateTransactionRef() {
        return "PGS" + System.currentTimeMillis();
    }
}
