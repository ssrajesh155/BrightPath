package com.brightpath.platform.repository;

import com.brightpath.platform.entity.QuestionStep;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionStepRepository extends JpaRepository<QuestionStep, Long> {
    List<QuestionStep> findByQuestionIdOrderByStepOrderAsc(Long questionId);
}
