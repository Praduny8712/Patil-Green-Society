package com.patilgreen.society.repository;

import com.patilgreen.society.entity.FlatOwner;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface FlatOwnerRepository extends JpaRepository<FlatOwner, Long> {
    Optional<FlatOwner> findByLoginId(String loginId);
    Optional<FlatOwner> findByFlatNumber(String flatNumber);
    boolean existsByFlatNumber(String flatNumber);
    boolean existsByLoginId(String loginId);
    boolean existsByEmail(String email);

    Page<FlatOwner> findByOwnerNameContainingIgnoreCaseOrFlatNumberContainingIgnoreCaseOrMobileContainingIgnoreCase(
            String ownerName, String flatNumber, String mobile, Pageable pageable);
}
