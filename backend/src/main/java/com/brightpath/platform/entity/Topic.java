package com.brightpath.platform.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "topics")
public class Topic {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "chapter_id", nullable = false)
    private Chapter chapter;

    @Column(nullable = false, unique = true, length = 100)
    private String slug;

    @Column(name = "section_code", nullable = false, length = 20)
    private String sectionCode;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(name = "what_is_it", columnDefinition = "TEXT")
    private String whatIsIt;

    @Column(name = "why_use_it", columnDefinition = "TEXT")
    private String whyUseIt;

    @Column(name = "how_it_works", columnDefinition = "TEXT")
    private String howItWorks;

    @Column(name = "daily_example", columnDefinition = "TEXT")
    private String dailyExample;

    @Column(name = "visual_key", nullable = false, length = 80)
    private String visualKey;

    @Column(name = "key_points_json", columnDefinition = "JSON")
    private String keyPointsJson;

    public Long getId() { return id; }
    public Chapter getChapter() { return chapter; }
    public String getSlug() { return slug; }
    public String getSectionCode() { return sectionCode; }
    public Integer getDisplayOrder() { return displayOrder; }
    public String getTitle() { return title; }
    public String getWhatIsIt() { return whatIsIt; }
    public String getWhyUseIt() { return whyUseIt; }
    public String getHowItWorks() { return howItWorks; }
    public String getDailyExample() { return dailyExample; }
    public String getVisualKey() { return visualKey; }
    public String getKeyPointsJson() { return keyPointsJson; }
}
