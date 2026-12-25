package com.brightpath.platform.repository;

import com.brightpath.platform.entity.AiMessage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AiMessageRepository extends JpaRepository<AiMessage, Long> {
    List<AiMessage> findByConversationIdOrderByCreatedAtAscIdAsc(Long conversationId);
    List<AiMessage> findTop20ByConversationStudentKeyAndRoleOrderByCreatedAtDescIdDesc(
            String studentKey, AiMessage.Role role);
    void deleteByConversationId(Long conversationId);
    void deleteByConversationStudentKey(String studentKey);
}
