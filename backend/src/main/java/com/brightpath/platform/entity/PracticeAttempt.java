package com.brightpath.platform.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "practice_attempts")
public class PracticeAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_key", nullable = false, length = 80)
    private String studentKey;

    @Column(name = "question_code", nullable = false, length = 40)
    private String questionCode;

    @Column(name = "submitted_value", nullable = false, columnDefinition = "TEXT")
    private String submittedValue;

    @Column(name = "is_correct", nullable = false)
    private Boolean isCorrect;

    @Column(name = "hints_used", nullable = false)
    private Integer hintsUsed;

    @Column(name = "attempted_at", nullable = false)
    private Instant attemptedAt;

    public PracticeAttempt() {}

    public PracticeAttempt(String studentKey, String questionCode, String submittedValue, boolean isCorrect, int hintsUsed) {
        this.studentKey = studentKey;
        this.questionCode = questionCode;
        this.submittedValue = submittedValue;
        this.isCorrect = isCorrect;
        this.hintsUsed = hintsUsed;
        this.attemptedAt = Instant.now();
    }

    public Long getId() { return id; }
    public String getStudentKey() { return studentKey; }
    public String getQuestionCode() { return questionCode; }
    public String getSubmittedValue() { return submittedValue; }
    public Boolean getIsCorrect() { return isCorrect; }
    public Integer getHintsUsed() { return hintsUsed; }
    public Instant getAttemptedAt() { return attemptedAt; }
}
