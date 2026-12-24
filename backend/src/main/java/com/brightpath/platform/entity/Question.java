package com.brightpath.platform.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "questions")
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "exercise_id", nullable = false)
    private Exercise exercise;

    @Column(name = "question_code", nullable = false, unique = true, length = 40)
    private String questionCode;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(name = "question_text", nullable = false, columnDefinition = "TEXT")
    private String questionText;

    @Column(name = "simple_meaning", columnDefinition = "TEXT")
    private String simpleMeaning;

    @Column(name = "required_concept", columnDefinition = "TEXT")
    private String requiredConcept;

    @Column(name = "visual_type", nullable = false, length = 80)
    private String visualType;

    @Column(name = "final_answer", columnDefinition = "TEXT")
    private String finalAnswer;

    @Column(name = "is_verified", nullable = false)
    private Boolean isVerified;

    public Long getId() { return id; }
    public Exercise getExercise() { return exercise; }
    public String getQuestionCode() { return questionCode; }
    public Integer getDisplayOrder() { return displayOrder; }
    public String getQuestionText() { return questionText; }
    public String getSimpleMeaning() { return simpleMeaning; }
    public String getRequiredConcept() { return requiredConcept; }
    public String getVisualType() { return visualType; }
    public String getFinalAnswer() { return finalAnswer; }
    public Boolean getIsVerified() { return isVerified; }
}
