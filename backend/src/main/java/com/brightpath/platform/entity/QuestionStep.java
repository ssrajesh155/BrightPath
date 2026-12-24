package com.brightpath.platform.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "question_steps")
public class QuestionStep {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "question_id", nullable = false)
    private Question question;

    @Column(name = "step_order", nullable = false)
    private Integer stepOrder;

    @Column(nullable = false, length = 160)
    private String title;

    @Column(name = "formula_latex", columnDefinition = "TEXT")
    private String formulaLatex;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String explanation;

    @Column(name = "animation_key", length = 80)
    private String animationKey;

    @Column(name = "payload_json", columnDefinition = "JSON")
    private String payloadJson;

    public Long getId() { return id; }
    public Question getQuestion() { return question; }
    public Integer getStepOrder() { return stepOrder; }
    public String getTitle() { return title; }
    public String getFormulaLatex() { return formulaLatex; }
    public String getExplanation() { return explanation; }
    public String getAnimationKey() { return animationKey; }
    public String getPayloadJson() { return payloadJson; }
}
