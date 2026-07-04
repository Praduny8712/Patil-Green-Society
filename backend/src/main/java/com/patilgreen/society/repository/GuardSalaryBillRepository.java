package com.patilgreen.society.repository;

import com.patilgreen.society.entity.GuardSalaryBill;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface GuardSalaryBillRepository extends JpaRepository<GuardSalaryBill, Long> {
    List<GuardSalaryBill> findByGuardIdOrderByDueDateDesc(Long guardId);
    Optional<GuardSalaryBill> findByGuardIdAndBillMonth(Long guardId, String billMonth);
}
