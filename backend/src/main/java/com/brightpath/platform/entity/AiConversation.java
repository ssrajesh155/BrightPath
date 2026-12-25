package com.brightpath.platform.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "ai_conversations")
public class AiConversation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "conversation_uuid", nullable = false, unique = true, length = 64)
    private String conversationUuid;

    @Column(name = "student_key", nullable = false, length = 80)
    private String studentKey;

    @Column(nullable = false, length = 180)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(name = "tutor_mode", nullable = false, length = 20)
    private AiTutorMode tutorMode = AiTutorMode.GENERAL;

    @Column(name = "subject_context", length = 120)
    private String subjectContext;

    @Column(name = "topic_slug", length = 120)
    private String topicSlug;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public AiConversation() {}

    public AiConversation(
            String conversationUuid,
            String studentKey,
            String title,
            AiTutorMode tutorMode,
            String subjectContext,
            String topicSlug) {
        this.conversationUuid = conversationUuid;
        this.studentKey = studentKey;
        this.title = title;
        this.tutorMode = tutorMode == null ? AiTutorMode.GENERAL : tutorMode;
        this.subjectContext = subjectContext;
        this.topicSlug = topicSlug;
        Instant now = Instant.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    public Long getId() { return id; }
    public String getConversationUuid() { return conversationUuid; }
    public String getStudentKey() { return studentKey; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; touch(); }
    public AiTutorMode getTutorMode() { return tutorMode; }
    public void setTutorMode(AiTutorMode tutorMode) { this.tutorMode = tutorMode; touch(); }
    public String getSubjectContext() { return subjectContext; }
    public void setSubjectContext(String subjectContext) { this.subjectContext = subjectContext; touch(); }
    public String getTopicSlug() { return topicSlug; }
    public void setTopicSlug(String topicSlug) { this.topicSlug = topicSlug; touch(); }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void touch() { this.updatedAt = Instant.now(); }
}
