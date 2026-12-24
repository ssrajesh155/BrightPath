package com.brightpath.platform.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "chapters")
public class Chapter {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 80)
    private String slug;

    @Column(name = "chapter_number", nullable = false)
    private Integer chapterNumber;

    @Column(nullable = false, length = 60)
    private String subject;

    @Column(name = "class_level", nullable = false)
    private Integer classLevel;

    @Column(nullable = false, length = 160)
    private String title;

    @Column(nullable = false, length = 60)
    private String edition;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String summary;

    @Column(name = "is_published", nullable = false)
    private Boolean isPublished;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public Integer getChapterNumber() { return chapterNumber; }
    public String getSubject() { return subject; }
    public Integer getClassLevel() { return classLevel; }
    public String getTitle() { return title; }
    public String getEdition() { return edition; }
    public String getSummary() { return summary; }
    public Boolean getIsPublished() { return isPublished; }
    public Instant getCreatedAt() { return createdAt; }
}
