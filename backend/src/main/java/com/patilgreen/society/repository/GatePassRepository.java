package com.patilgreen.society.repository;

import com.patilgreen.society.entity.GatePass;
import com.patilgreen.society.enums.GatePassStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GatePassRepository extends JpaRepository<GatePass, Long> {
    List<GatePass> findByFlatOwnerIdOrderByCreatedAtDesc(Long flatOwnerId);
    List<GatePass> findByGuardIdOrderByCreatedAtDesc(Long guardId);
    List<GatePass> findByFlatOwnerIdAndStatus(Long flatOwnerId, GatePassStatus status);
    List<GatePass> findAllByOrderByCreatedAtDesc();
    List<GatePass> findByGuardIdAndCreatedAtAfterOrderByCreatedAtDesc(Long guardId, java.time.LocalDateTime after);
}
