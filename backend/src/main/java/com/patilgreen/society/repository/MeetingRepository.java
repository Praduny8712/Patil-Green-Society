package com.patilgreen.society.repository;

import com.patilgreen.society.entity.Meeting;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MeetingRepository extends JpaRepository<Meeting, Long> {
    List<Meeting> findTop5ByOrderByDateDescTimeDesc();
}
