package com.brightpath.platform.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "exercises")
public class Exercise {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "chapter_id", nullable = false)
    private Chapter chapter;

    @Column(nullable = false, unique = true, length = 80)
    private String slug;

    @Column(name = "exercise_code", nullable = false, length = 20)
    private String exerciseCode;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    public Long getId() { return id; }
    public Chapter getChapter() { return chapter; }
    public String getSlug() { return slug; }
    public String getExerciseCode() { return exerciseCode; }
    public Integer getDisplayOrder() { return displayOrder; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
}
