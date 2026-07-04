package com.patilgreen.society.repository;

import com.patilgreen.society.entity.Notice;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NoticeRepository extends JpaRepository<Notice, Long> {
    List<Notice> findTop10ByOrderByCreatedAtDesc();
}
