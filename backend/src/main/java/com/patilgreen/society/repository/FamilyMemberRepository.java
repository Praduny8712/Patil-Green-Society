package com.patilgreen.society.repository;

import com.patilgreen.society.entity.FamilyMember;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FamilyMemberRepository extends JpaRepository<FamilyMember, Long> {
    List<FamilyMember> findByFlatOwnerId(Long flatOwnerId);
}
