package com.brightpath.platform.ai;

import com.brightpath.platform.entity.AiTutorMode;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.Instant;
import java.util.List;

public final class AiDtos {

    private AiDtos() {}

    public record ChatRequest(
            String conversationId,
            @NotBlank(message = "studentKey is required")
            @Size(max = 80)
            String studentKey,
            @NotBlank(message = "Please enter a question before sending.")
            @Size(max = 6000, message = "Question must be 6000 characters or fewer.")
            String message,
            AiTutorMode mode,
            Boolean hintOnly,
            @Size(max = 180)
            String pageContext,
            @Size(max = 180)
            String chapterContext,
            @Size(max = 120)
            String topicSlug,
            @Size(max = 1000)
            String clientProgressSummary
    ) {}

    public record RegenerateRequest(
            @NotBlank(message = "conversationId is required")
            String conversationId,
            @NotBlank(message = "studentKey is required")
            String studentKey,
            AiTutorMode mode,
            Boolean hintOnly,
            String clientProgressSummary
    ) {}

    public record MessageDto(
            Long id,
            String role,
            String content,
            AiTutorMode mode,
            boolean hasImage,
            String imageMimeType,
            String detectedTopic,
            String suggestedVisualRoute,
            String suggestedVisualLabel,
            String provider,
            String model,
            Instant createdAt
    ) {}

    public record ConversationSummaryDto(
            String conversationId,
            String title,
            AiTutorMode mode,
            String subjectContext,
            String topicSlug,
            Instant updatedAt
    ) {}

    public record RecentQuestionDto(
            String conversationId,
            String questionPreview,
            String detectedTopic,
            AiTutorMode mode,
            Instant createdAt
    ) {}

    public record TopicInsightDto(
            String subject,
            String topicName,
            String topicSlug,
            int questionCount,
            int weaknessScore,
            String route,
            String reason
    ) {}

    public record RevisionSuggestionDto(
            String title,
            String subject,
            String reason,
            String route,
            String ctaLabel
    ) {}

    public record SmartInsightsDto(
            List<RecentQuestionDto> recentlyAsked,
            List<TopicInsightDto> weakTopics,
            List<RevisionSuggestionDto> suggestedRevisions,
            RevisionSuggestionDto recommendedNext
    ) {}

    public record ChatResponseDto(
            String conversationId,
            String title,
            AiTutorMode mode,
            MessageDto userMessage,
            MessageDto assistantMessage,
            SmartInsightsDto smartInsights
    ) {}

    public record ConversationDetailDto(
            String conversationId,
            String title,
            AiTutorMode mode,
            String subjectContext,
            String topicSlug,
            List<MessageDto> messages
    ) {}

    public record HistoryListResponseDto(
            List<ConversationSummaryDto> conversations,
            SmartInsightsDto smartInsights
    ) {}

    public record StatusDto(
            boolean enabled,
            boolean configured,
            String provider,
            String model,
            long maxImageBytes,
            int rateLimitPerMinute,
            List<String> modes,
            String setupMessage
    ) {}
}
