package com.patilgreen.society.repository;

import com.patilgreen.society.entity.Complaint;
import com.patilgreen.society.enums.ComplaintStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByFlatOwnerIdOrderByCreatedAtDesc(Long flatOwnerId);
    Page<Complaint> findByStatus(ComplaintStatus status, Pageable pageable);
}
