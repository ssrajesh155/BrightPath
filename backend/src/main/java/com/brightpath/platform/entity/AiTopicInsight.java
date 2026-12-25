package com.brightpath.platform.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "ai_topic_insights")
public class AiTopicInsight {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_key", nullable = false, length = 80)
    private String studentKey;

    @Column(nullable = false, length = 40)
    private String subject;

    @Column(name = "topic_name", nullable = false, length = 140)
    private String topicName;

    @Column(name = "topic_slug", length = 120)
    private String topicSlug;

    @Column(name = "question_count", nullable = false)
    private Integer questionCount = 1;

    @Column(name = "weakness_score", nullable = false)
    private Integer weaknessScore = 1;

    @Column(name = "last_question", length = 300)
    private String lastQuestion;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public AiTopicInsight() {}

    public AiTopicInsight(String studentKey, String subject, String topicName, String topicSlug, String lastQuestion) {
        this.studentKey = studentKey;
        this.subject = subject;
        this.topicName = topicName;
        this.topicSlug = topicSlug;
        this.questionCount = 1;
        this.weaknessScore = 1;
        this.lastQuestion = lastQuestion;
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public String getStudentKey() { return studentKey; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getTopicName() { return topicName; }
    public String getTopicSlug() { return topicSlug; }
    public void setTopicSlug(String topicSlug) { this.topicSlug = topicSlug; }
    public Integer getQuestionCount() { return questionCount; }
    public void setQuestionCount(Integer questionCount) { this.questionCount = questionCount; }
    public Integer getWeaknessScore() { return weaknessScore; }
    public void setWeaknessScore(Integer weaknessScore) { this.weaknessScore = weaknessScore; }
    public String getLastQuestion() { return lastQuestion; }
    public void setLastQuestion(String lastQuestion) { this.lastQuestion = lastQuestion; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
