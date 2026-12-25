package com.brightpath.platform.repository;

import com.brightpath.platform.entity.AiTopicInsight;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AiTopicInsightRepository extends JpaRepository<AiTopicInsight, Long> {
    Optional<AiTopicInsight> findByStudentKeyAndTopicName(String studentKey, String topicName);
    List<AiTopicInsight> findTop8ByStudentKeyOrderByWeaknessScoreDescUpdatedAtDesc(String studentKey);
}
