package com.brightpath.platform.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "ai_messages")
public class AiMessage {

    public enum Role { USER, ASSISTANT }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "conversation_id", nullable = false)
    private AiConversation conversation;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role;

    @Column(nullable = false, columnDefinition = "MEDIUMTEXT")
    private String content;

    @Enumerated(EnumType.STRING)
    @Column(name = "tutor_mode", nullable = false, length = 20)
    private AiTutorMode tutorMode = AiTutorMode.GENERAL;

    @Column(name = "has_image", nullable = false)
    private Boolean hasImage = false;

    @Column(name = "image_mime_type", length = 40)
    private String imageMimeType;

    @Column(name = "detected_topic", length = 140)
    private String detectedTopic;

    @Column(name = "weak_area_tag", length = 140)
    private String weakAreaTag;

    @Column(name = "suggested_visual_route", length = 240)
    private String suggestedVisualRoute;

    @Column(length = 40)
    private String provider;

    @Column(length = 80)
    private String model;

    @Column(name = "prompt_tokens")
    private Integer promptTokens;

    @Column(name = "completion_tokens")
    private Integer completionTokens;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    public AiMessage() {}

    public AiMessage(
            AiConversation conversation,
            Role role,
            String content,
            AiTutorMode tutorMode,
            boolean hasImage,
            String imageMimeType) {
        this.conversation = conversation;
        this.role = role;
        this.content = content;
        this.tutorMode = tutorMode == null ? AiTutorMode.GENERAL : tutorMode;
        this.hasImage = hasImage;
        this.imageMimeType = imageMimeType;
        this.createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public AiConversation getConversation() { return conversation; }
    public Role getRole() { return role; }
    public String getContent() { return content; }
    public AiTutorMode getTutorMode() { return tutorMode; }
    public Boolean getHasImage() { return hasImage; }
    public String getImageMimeType() { return imageMimeType; }
    public String getDetectedTopic() { return detectedTopic; }
    public void setDetectedTopic(String detectedTopic) { this.detectedTopic = detectedTopic; }
    public String getWeakAreaTag() { return weakAreaTag; }
    public void setWeakAreaTag(String weakAreaTag) { this.weakAreaTag = weakAreaTag; }
    public String getSuggestedVisualRoute() { return suggestedVisualRoute; }
    public void setSuggestedVisualRoute(String suggestedVisualRoute) { this.suggestedVisualRoute = suggestedVisualRoute; }
    public String getProvider() { return provider; }
    public void setProvider(String provider) { this.provider = provider; }
    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }
    public Integer getPromptTokens() { return promptTokens; }
    public void setPromptTokens(Integer promptTokens) { this.promptTokens = promptTokens; }
    public Integer getCompletionTokens() { return completionTokens; }
    public void setCompletionTokens(Integer completionTokens) { this.completionTokens = completionTokens; }
    public Instant getCreatedAt() { return createdAt; }
}
