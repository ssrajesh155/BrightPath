package com.brightpath.platform.repository;

import com.brightpath.platform.entity.PracticeAttempt;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PracticeAttemptRepository extends JpaRepository<PracticeAttempt, Long> {
    List<PracticeAttempt> findTop20ByStudentKeyOrderByAttemptedAtDesc(String studentKey);
}
