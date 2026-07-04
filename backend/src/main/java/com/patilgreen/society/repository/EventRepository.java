package com.patilgreen.society.repository;

import com.patilgreen.society.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByDateGreaterThanEqualOrderByDateAscTimeAsc(LocalDate date);
}
