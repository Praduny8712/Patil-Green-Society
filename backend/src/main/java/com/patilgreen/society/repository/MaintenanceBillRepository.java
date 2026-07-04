package com.patilgreen.society.repository;

import com.patilgreen.society.entity.MaintenanceBill;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MaintenanceBillRepository extends JpaRepository<MaintenanceBill, Long> {
    List<MaintenanceBill> findByFlatOwnerId(Long flatOwnerId);
    List<MaintenanceBill> findByFlatOwnerIdOrderByDueDateDesc(Long flatOwnerId);
    boolean existsByFlatOwnerIdAndBillMonth(Long flatOwnerId, String billMonth);
    Page<MaintenanceBill> findByFlatNumberContainingIgnoreCaseOrOwnerNameContainingIgnoreCase(
            String flatNumber, String ownerName, Pageable pageable);
}
