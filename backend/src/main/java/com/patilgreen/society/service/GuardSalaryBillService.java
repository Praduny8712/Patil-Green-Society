package com.patilgreen.society.service;

import com.patilgreen.society.dto.GuardSalaryBillRequest;
import com.patilgreen.society.dto.GuardSalaryBillResponse;
import com.patilgreen.society.entity.Guard;
import com.patilgreen.society.entity.GuardSalaryBill;
import com.patilgreen.society.enums.PaymentStatus;
import com.patilgreen.society.exception.BadRequestException;
import com.patilgreen.society.exception.ResourceNotFoundException;
import com.patilgreen.society.repository.GuardRepository;
import com.patilgreen.society.repository.GuardSalaryBillRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class GuardSalaryBillService {

    private final GuardSalaryBillRepository salaryBillRepository;
    private final GuardRepository guardRepository;

    public GuardSalaryBillService(GuardSalaryBillRepository salaryBillRepository,
                                  GuardRepository guardRepository) {
        this.salaryBillRepository = salaryBillRepository;
        this.guardRepository = guardRepository;
    }

    @Transactional
    public GuardSalaryBillResponse create(GuardSalaryBillRequest request) {
        Guard guard = guardRepository.findById(request.getGuardId())
                .orElseThrow(() -> new ResourceNotFoundException("Guard not found"));

        if (salaryBillRepository.findByGuardIdAndBillMonth(guard.getId(), request.getBillMonth()).isPresent()) {
            throw new BadRequestException("Salary bill already exists for this month");
        }

        YearMonth ym = YearMonth.parse(request.getBillMonth());
        GuardSalaryBill bill = new GuardSalaryBill();
        bill.setGuard(guard);
        bill.setAmount(request.getAmount());
        bill.setBillMonth(request.getBillMonth());
        bill.setDueDate(ym.atDay(1));
        bill.setPaymentStatus(PaymentStatus.PENDING);

        return toResponse(salaryBillRepository.save(bill));
    }

    public List<GuardSalaryBillResponse> getAll() {
        return salaryBillRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<GuardSalaryBillResponse> getByGuardId(Long guardId) {
        return salaryBillRepository.findByGuardIdOrderByDueDateDesc(guardId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public GuardSalaryBillResponse markPaid(Long id) {
        GuardSalaryBill bill = salaryBillRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Salary bill not found"));
        bill.setPaymentStatus(PaymentStatus.PAID);
        bill.setPaidAt(LocalDateTime.now());
        return toResponse(salaryBillRepository.save(bill));
    }

    public void delete(Long id) {
        salaryBillRepository.deleteById(id);
    }

    private GuardSalaryBillResponse toResponse(GuardSalaryBill bill) {
        GuardSalaryBillResponse r = new GuardSalaryBillResponse();
        r.setId(bill.getId());
        r.setGuardId(bill.getGuard().getId());
        r.setGuardName(bill.getGuard().getName());
        r.setAmount(bill.getAmount());
        r.setBillMonth(bill.getBillMonth());
        r.setDueDate(bill.getDueDate());
        r.setPaymentStatus(bill.getPaymentStatus());
        r.setPaidAt(bill.getPaidAt());
        r.setCreatedAt(bill.getCreatedAt());
        return r;
    }
}
