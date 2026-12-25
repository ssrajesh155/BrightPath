package com.brightpath.platform.repository;

import com.brightpath.platform.entity.AiConversation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AiConversationRepository extends JpaRepository<AiConversation, Long> {
    List<AiConversation> findByStudentKeyOrderByUpdatedAtDesc(String studentKey);
    Optional<AiConversation> findByConversationUuidAndStudentKey(String conversationUuid, String studentKey);
    void deleteByStudentKey(String studentKey);
}
