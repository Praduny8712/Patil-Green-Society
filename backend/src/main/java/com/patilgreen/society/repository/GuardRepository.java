package com.patilgreen.society.repository;

import com.patilgreen.society.entity.Guard;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface GuardRepository extends JpaRepository<Guard, Long> {
    Optional<Guard> findByLoginId(String loginId);
    boolean existsByLoginId(String loginId);
}
