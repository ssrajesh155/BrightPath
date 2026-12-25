package com.brightpath.platform.ai;

import com.brightpath.platform.ai.AiDtos.*;
import com.brightpath.platform.ai.AiPromptBuilder.TopicMatch;
import com.brightpath.platform.ai.AiProvider.AiProviderRequest;
import com.brightpath.platform.ai.AiProvider.AiProviderResponse;
import com.brightpath.platform.ai.AiProvider.Turn;
import com.brightpath.platform.entity.*;
import com.brightpath.platform.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.Instant;
import java.util.*;

@Service
public class AiAssistantService {

    private static final int MAX_HISTORY_TURNS = 12;

    private final AiProperties properties;
    private final AiProviderRouter providerRouter;
    private final AiRateLimiterService rateLimiter;
    private final AiImageValidator imageValidator;
    private final AiPromptBuilder promptBuilder;
    private final AiConversationRepository conversationRepository;
    private final AiMessageRepository messageRepository;
    private final AiTopicInsightRepository topicInsightRepository;
    private final PracticeAttemptRepository practiceAttemptRepository;
    private final StudentProgressRepository studentProgressRepository;

    public AiAssistantService(
            AiProperties properties,
            AiProviderRouter providerRouter,
            AiRateLimiterService rateLimiter,
            AiImageValidator imageValidator,
            AiPromptBuilder promptBuilder,
            AiConversationRepository conversationRepository,
            AiMessageRepository messageRepository,
            AiTopicInsightRepository topicInsightRepository,
            PracticeAttemptRepository practiceAttemptRepository,
            StudentProgressRepository studentProgressRepository
    ) {
        this.properties = properties;
        this.providerRouter = providerRouter;
        this.rateLimiter = rateLimiter;
        this.imageValidator = imageValidator;
        this.promptBuilder = promptBuilder;
        this.conversationRepository = conversationRepository;
        this.messageRepository = messageRepository;
        this.topicInsightRepository = topicInsightRepository;
        this.practiceAttemptRepository = practiceAttemptRepository;
        this.studentProgressRepository = studentProgressRepository;
    }

    public StatusDto getStatus() {
        AiProvider provider = providerRouter.getActiveProvider();
        boolean configured = provider.isConfigured();
        String providerLabel = "groq".equalsIgnoreCase(provider.getProviderName()) ? "Groq AI" : "Google Gemini AI";
        String keyVar = "groq".equalsIgnoreCase(provider.getProviderName()) ? "GROQ_API_KEY" : "GEMINI_API_KEY";
        String setupMessage = configured
                ? providerLabel + " Tutor is active and ready."
                : "Set the " + keyVar + " environment variable on the backend to enable live AI answers.";

        return new StatusDto(
                properties.isEnabled(),
                configured,
                provider.getProviderName(),
                provider.getModelName(),
                properties.getMaxImageBytes(),
                properties.getRateLimit().getRequestsPerMinute(),
                List.of("GENERAL", "MATHS", "SCIENCE"),
                setupMessage
        );
    }

    @Transactional
    public ChatResponseDto chat(ChatRequest req, String clientIp) {
        String studentKey = sanitizeStudentKey(req.studentKey());
        rateLimiter.checkRateLimit(studentKey + ":" + safeIp(clientIp));

        AiTutorMode mode = req.mode() == null ? AiTutorMode.GENERAL : req.mode();
        boolean hintOnly = Boolean.TRUE.equals(req.hintOnly());

        AiConversation conversation = resolveOrCreateConversation(
                req.conversationId(), studentKey, req.message(), mode, req.chapterContext(), req.topicSlug());

        List<AiMessage> priorMessages = messageRepository
                .findByConversationIdOrderByCreatedAtAscIdAsc(conversation.getId());

        TopicMatch topicMatch = promptBuilder.detectTopic(req.message(), mode, req.topicSlug());
        List<AiTopicInsight> insights = topicInsightRepository
                .findTop8ByStudentKeyOrderByWeaknessScoreDescUpdatedAtDesc(studentKey);
        List<PracticeAttempt> attempts = practiceAttemptRepository
                .findTop20ByStudentKeyOrderByAttemptedAtDesc(studentKey);
        List<StudentProgress> progress = studentProgressRepository.findByStudentKey(studentKey);

        String systemPrompt = promptBuilder.buildSystemInstruction(
                mode, hintOnly, false, req.pageContext(), req.chapterContext(), req.topicSlug(),
                req.clientProgressSummary(), insights, attempts, progress);

        AiProvider provider = providerRouter.getActiveProvider();
        AiProviderResponse aiResponse = provider.generate(new AiProviderRequest(
                systemPrompt,
                toRecentTurns(priorMessages),
                req.message().trim(),
                null,
                null,
                mode == AiTutorMode.MATHS ? 0.25 : 0.45
        ));

        AiMessage userMsg = new AiMessage(
                conversation, AiMessage.Role.USER, req.message().trim(), mode, false, null);
        userMsg.setDetectedTopic(topicMatch.topicName());
        userMsg = messageRepository.save(userMsg);

        AiMessage assistantMsg = buildAssistantMessage(conversation, mode, topicMatch, aiResponse);
        assistantMsg = messageRepository.save(assistantMsg);

        recordTopicInsight(studentKey, topicMatch, req.message(), hintOnly);
        conversation.setTutorMode(mode);
        conversation.touch();
        conversationRepository.save(conversation);

        return new ChatResponseDto(
                conversation.getConversationUuid(),
                conversation.getTitle(),
                mode,
                toMessageDto(userMsg, null),
                toMessageDto(assistantMsg, topicMatch.visualLabel()),
                buildSmartInsights(studentKey)
        );
    }

    @Transactional
    public ChatResponseDto solveImageQuestion(
            MultipartFile file,
            String prompt,
            String studentKeyRaw,
            String conversationId,
            AiTutorMode modeRaw,
            boolean hintOnly,
            String pageContext,
            String clientProgressSummary,
            String clientIp
    ) {
        String studentKey = sanitizeStudentKey(studentKeyRaw);
        rateLimiter.checkRateLimit(studentKey + ":" + safeIp(clientIp));

        AiImageValidator.ValidatedImage validated = imageValidator.validate(file);
        AiTutorMode mode = modeRaw == null ? AiTutorMode.MATHS : modeRaw;
        String effectivePrompt = (prompt == null || prompt.isBlank())
                ? "Please read the question shown in this image carefully and explain the complete step-by-step solution."
                : prompt.trim();

        String displayUserText = effectivePrompt + "\n\n[Attached image: " + validated.mimeType() + "]";
        AiConversation conversation = resolveOrCreateConversation(
                conversationId, studentKey, effectivePrompt, mode, pageContext, null);

        List<AiMessage> priorMessages = messageRepository
                .findByConversationIdOrderByCreatedAtAscIdAsc(conversation.getId());
        TopicMatch topicMatch = promptBuilder.detectTopic(effectivePrompt, mode, null);

        List<AiTopicInsight> insights = topicInsightRepository
                .findTop8ByStudentKeyOrderByWeaknessScoreDescUpdatedAtDesc(studentKey);
        List<PracticeAttempt> attempts = practiceAttemptRepository
                .findTop20ByStudentKeyOrderByAttemptedAtDesc(studentKey);
        List<StudentProgress> progress = studentProgressRepository.findByStudentKey(studentKey);

        String systemPrompt = promptBuilder.buildSystemInstruction(
                mode, hintOnly, true, pageContext, null, null,
                clientProgressSummary, insights, attempts, progress);

        AiProvider provider = providerRouter.getActiveProvider();
        AiProviderResponse aiResponse = provider.generate(new AiProviderRequest(
                systemPrompt,
                toRecentTurns(priorMessages),
                effectivePrompt,
                validated.bytes(),
                validated.mimeType(),
                0.25
        ));

        AiMessage userMsg = new AiMessage(
                conversation, AiMessage.Role.USER, displayUserText, mode, true, validated.mimeType());
        userMsg.setDetectedTopic(topicMatch.topicName());
        userMsg = messageRepository.save(userMsg);

        AiMessage assistantMsg = buildAssistantMessage(conversation, mode, topicMatch, aiResponse);
        assistantMsg = messageRepository.save(assistantMsg);

        recordTopicInsight(studentKey, topicMatch, effectivePrompt, true);
        conversation.setTutorMode(mode);
        conversation.touch();
        conversationRepository.save(conversation);

        return new ChatResponseDto(
                conversation.getConversationUuid(),
                conversation.getTitle(),
                mode,
                toMessageDto(userMsg, null),
                toMessageDto(assistantMsg, topicMatch.visualLabel()),
                buildSmartInsights(studentKey)
        );
    }

    @Transactional
    public ChatResponseDto regenerateLastAnswer(RegenerateRequest req, String clientIp) {
        String studentKey = sanitizeStudentKey(req.studentKey());
        rateLimiter.checkRateLimit(studentKey + ":" + safeIp(clientIp));

        AiConversation conversation = conversationRepository
                .findByConversationUuidAndStudentKey(req.conversationId(), studentKey)
                .orElseThrow(() -> new AiServiceException(
                        HttpStatus.NOT_FOUND, "CONVERSATION_NOT_FOUND", "Conversation not found."));

        List<AiMessage> messages = messageRepository.findByConversationIdOrderByCreatedAtAscIdAsc(conversation.getId());
        AiMessage lastUser = null;
        for (int i = messages.size() - 1; i >= 0; i--) {
            if (messages.get(i).getRole() == AiMessage.Role.USER) {
                lastUser = messages.get(i);
                break;
            }
        }
        if (lastUser == null) {
            throw new AiServiceException(HttpStatus.BAD_REQUEST, "NO_USER_MESSAGE",
                    "There is no previous question in this chat to regenerate.");
        }

        AiTutorMode mode = req.mode() != null ? req.mode() : lastUser.getTutorMode();
        boolean hintOnly = Boolean.TRUE.equals(req.hintOnly());

        // Use turns strictly before the last user question
        List<AiMessage> beforeLastUser = new ArrayList<>();
        for (AiMessage m : messages) {
            if (Objects.equals(m.getId(), lastUser.getId())) break;
            beforeLastUser.add(m);
        }

        TopicMatch topicMatch = promptBuilder.detectTopic(lastUser.getContent(), mode, conversation.getTopicSlug());
        List<AiTopicInsight> insights = topicInsightRepository
                .findTop8ByStudentKeyOrderByWeaknessScoreDescUpdatedAtDesc(studentKey);
        List<PracticeAttempt> attempts = practiceAttemptRepository
                .findTop20ByStudentKeyOrderByAttemptedAtDesc(studentKey);
        List<StudentProgress> progress = studentProgressRepository.findByStudentKey(studentKey);

        String systemPrompt = promptBuilder.buildSystemInstruction(
                mode, hintOnly, Boolean.TRUE.equals(lastUser.getHasImage()),
                conversation.getSubjectContext(), null, conversation.getTopicSlug(),
                req.clientProgressSummary(), insights, attempts, progress)
                + "\nREGENERATE INSTRUCTION: Give an even clearer, well-structured explanation with a fresh helpful angle or example.\n";

        AiProvider provider = providerRouter.getActiveProvider();
        AiProviderResponse aiResponse = provider.generate(new AiProviderRequest(
                systemPrompt,
                toRecentTurns(beforeLastUser),
                lastUser.getContent(),
                null,
                null,
                0.55
        ));

        AiMessage assistantMsg = buildAssistantMessage(conversation, mode, topicMatch, aiResponse);
        assistantMsg = messageRepository.save(assistantMsg);
        conversation.touch();
        conversationRepository.save(conversation);

        return new ChatResponseDto(
                conversation.getConversationUuid(),
                conversation.getTitle(),
                mode,
                toMessageDto(lastUser, null),
                toMessageDto(assistantMsg, topicMatch.visualLabel()),
                buildSmartInsights(studentKey)
        );
    }

    @Transactional(readOnly = true)
    public HistoryListResponseDto getHistory(String studentKeyRaw) {
        String studentKey = sanitizeStudentKey(studentKeyRaw);
        List<ConversationSummaryDto> conversations = conversationRepository
                .findByStudentKeyOrderByUpdatedAtDesc(studentKey)
                .stream()
                .map(c -> new ConversationSummaryDto(
                        c.getConversationUuid(),
                        c.getTitle(),
                        c.getTutorMode(),
                        c.getSubjectContext(),
                        c.getTopicSlug(),
                        c.getUpdatedAt()
                ))
                .toList();
        return new HistoryListResponseDto(conversations, buildSmartInsights(studentKey));
    }

    @Transactional(readOnly = true)
    public ConversationDetailDto getConversationDetail(String conversationId, String studentKeyRaw) {
        String studentKey = sanitizeStudentKey(studentKeyRaw);
        AiConversation conv = conversationRepository
                .findByConversationUuidAndStudentKey(conversationId, studentKey)
                .orElseThrow(() -> new AiServiceException(
                        HttpStatus.NOT_FOUND, "CONVERSATION_NOT_FOUND", "Conversation not found."));

        List<MessageDto> msgs = messageRepository.findByConversationIdOrderByCreatedAtAscIdAsc(conv.getId())
                .stream()
                .map(m -> toMessageDto(m, m.getSuggestedVisualRoute() != null ? "Explore Related 3D Model" : null))
                .toList();

        return new ConversationDetailDto(
                conv.getConversationUuid(),
                conv.getTitle(),
                conv.getTutorMode(),
                conv.getSubjectContext(),
                conv.getTopicSlug(),
                msgs
        );
    }

    @Transactional
    public void deleteConversation(String conversationId, String studentKeyRaw) {
        String studentKey = sanitizeStudentKey(studentKeyRaw);
        AiConversation conv = conversationRepository
                .findByConversationUuidAndStudentKey(conversationId, studentKey)
                .orElseThrow(() -> new AiServiceException(
                        HttpStatus.NOT_FOUND, "CONVERSATION_NOT_FOUND", "Conversation not found."));
        messageRepository.deleteByConversationId(conv.getId());
        conversationRepository.delete(conv);
    }

    @Transactional
    public void deleteAllHistory(String studentKeyRaw) {
        String studentKey = sanitizeStudentKey(studentKeyRaw);
        messageRepository.deleteByConversationStudentKey(studentKey);
        conversationRepository.deleteByStudentKey(studentKey);
    }

    @Transactional(readOnly = true)
    public SmartInsightsDto buildSmartInsights(String studentKeyRaw) {
        String studentKey = sanitizeStudentKey(studentKeyRaw);

        List<RecentQuestionDto> recent = messageRepository
                .findTop20ByConversationStudentKeyAndRoleOrderByCreatedAtDescIdDesc(studentKey, AiMessage.Role.USER)
                .stream()
                .limit(6)
                .map(m -> new RecentQuestionDto(
                        m.getConversation().getConversationUuid(),
                        truncate(m.getContent().replaceAll("\\s+", " "), 90),
                        m.getDetectedTopic(),
                        m.getTutorMode(),
                        m.getCreatedAt()
                ))
                .toList();

        List<AiTopicInsight> storedInsights = topicInsightRepository
                .findTop8ByStudentKeyOrderByWeaknessScoreDescUpdatedAtDesc(studentKey);

        List<TopicInsightDto> weakTopics = new ArrayList<>();
        for (AiTopicInsight ins : storedInsights) {
            if (ins.getWeaknessScore() > 0) {
                weakTopics.add(new TopicInsightDto(
                        ins.getSubject(),
                        ins.getTopicName(),
                        ins.getTopicSlug(),
                        ins.getQuestionCount(),
                        ins.getWeaknessScore(),
                        routeForTopic(ins.getSubject(), ins.getTopicSlug()),
                        ins.getQuestionCount() > 1
                                ? "Asked " + ins.getQuestionCount() + " doubts here"
                                : "Recently revised topic"
                ));
            }
        }

        // Pull incorrect practice attempts from existing BrightPath practice_attempts table
        List<PracticeAttempt> recentAttempts = practiceAttemptRepository
                .findTop20ByStudentKeyOrderByAttemptedAtDesc(studentKey);
        long missedMaths = recentAttempts.stream().filter(a -> Boolean.FALSE.equals(a.getIsCorrect())).count();
        if (missedMaths > 0 && weakTopics.stream().noneMatch(t -> "Euclid's Division Lemma & HCF".equals(t.topicName()))) {
            weakTopics.add(new TopicInsightDto(
                    "Mathematics",
                    "NCERT Practice Review",
                    "real-numbers",
                    (int) missedMaths,
                    (int) missedMaths + 1,
                    "/classes/class-10/mathematics/real-numbers",
                    missedMaths + " recent practice check(s) needed extra hints"
            ));
        }

        List<RevisionSuggestionDto> revisions = buildRevisionSuggestions(weakTopics);
        RevisionSuggestionDto recommendedNext = revisions.isEmpty()
                ? new RevisionSuggestionDto(
                        "Real Numbers · Euclid's Division Lemma",
                        "Mathematics",
                        "Start with interactive 3D division blocks and verified NCERT steps.",
                        "/classes/class-10/mathematics/real-numbers/topics/euclids-division-lemma",
                        "Open 3D Lesson"
                )
                : revisions.get(0);

        return new SmartInsightsDto(recent, weakTopics, revisions, recommendedNext);
    }

    private List<RevisionSuggestionDto> buildRevisionSuggestions(List<TopicInsightDto> weakTopics) {
        List<RevisionSuggestionDto> list = new ArrayList<>();
        Set<String> seenRoutes = new HashSet<>();

        for (TopicInsightDto topic : weakTopics) {
            if (topic.route() != null && seenRoutes.add(topic.route())) {
                list.add(new RevisionSuggestionDto(
                        topic.topicName(),
                        topic.subject(),
                        topic.reason() + " — watch the 3D steps & try a quick practice check.",
                        topic.route(),
                        "Revise in 3D"
                ));
            }
            if (list.size() >= 3) break;
        }

        if (list.size() < 3 && seenRoutes.add("/classes/class-10/science/chemical-reactions-and-equations/topics/balancing-chemical-equations")) {
            list.add(new RevisionSuggestionDto(
                    "Balancing Chemical Equations (3D Atom Counter)",
                    "Science",
                    "Practise keeping LHS & RHS atom counts equal without changing subscripts.",
                    "/classes/class-10/science/chemical-reactions-and-equations/topics/balancing-chemical-equations",
                    "Open 3D Atom Counter"
            ));
        }
        if (list.size() < 3 && seenRoutes.add("/classes/class-10/mathematics/real-numbers/topics/fundamental-theorem-of-arithmetic")) {
            list.add(new RevisionSuggestionDto(
                    "Fundamental Theorem of Arithmetic (3D Factor Tree)",
                    "Mathematics",
                    "Master prime factorisation, HCF & LCM for CBSE board exams.",
                    "/classes/class-10/mathematics/real-numbers/topics/fundamental-theorem-of-arithmetic",
                    "Open 3D Factor Tree"
            ));
        }
        if (list.size() < 3 && seenRoutes.add("/classes/class-10/science/chemical-reactions-and-equations/water-molecule-demo")) {
            list.add(new RevisionSuggestionDto(
                    "3D Water Molecule (H₂O · 104.45° Geometry)",
                    "Science",
                    "Inspect oxygen lone pairs and covalent electron sharing in 3D.",
                    "/classes/class-10/science/chemical-reactions-and-equations/water-molecule-demo",
                    "Inspect H₂O in 3D"
            ));
        }

        return list;
    }

    private String routeForTopic(String subject, String topicSlug) {
        if (topicSlug == null || topicSlug.isBlank()) {
            return "Science".equalsIgnoreCase(subject)
                    ? "/classes/class-10/science/chemical-reactions-and-equations"
                    : "/classes/class-10/mathematics/real-numbers";
        }
        if ("Science".equalsIgnoreCase(subject)) {
            if ("water-molecule-demo".equals(topicSlug)) {
                return "/classes/class-10/science/chemical-reactions-and-equations/water-molecule-demo";
            }
            if (List.of("chemical-equations", "balancing-chemical-equations", "combination-reactions",
                    "decomposition-reactions", "displacement-reactions", "double-displacement-reactions",
                    "oxidation-and-reduction", "corrosion", "rancidity").contains(topicSlug)) {
                return "/classes/class-10/science/chemical-reactions-and-equations/topics/" + topicSlug;
            }
            return "/classes/class-10/science/chemical-reactions-and-equations";
        }
        if (List.of("introduction-to-real-numbers", "euclids-division-lemma",
                "fundamental-theorem-of-arithmetic", "revisiting-irrational-numbers",
                "decimal-expansions").contains(topicSlug)) {
            return "/classes/class-10/mathematics/real-numbers/topics/" + topicSlug;
        }
        return "/classes/class-10/mathematics/real-numbers";
    }

    private AiConversation resolveOrCreateConversation(
            String conversationId,
            String studentKey,
            String prompt,
            AiTutorMode mode,
            String subjectContext,
            String topicSlug
    ) {
        if (conversationId != null && !conversationId.isBlank()) {
            Optional<AiConversation> existing = conversationRepository
                    .findByConversationUuidAndStudentKey(conversationId.trim(), studentKey);
            if (existing.isPresent()) {
                return existing.get();
            }
        }
        String uuid = UUID.randomUUID().toString();
        String title = buildConversationTitle(prompt);
        AiConversation created = new AiConversation(uuid, studentKey, title, mode, subjectContext, topicSlug);
        return conversationRepository.save(created);
    }

    private String buildConversationTitle(String prompt) {
        String clean = (prompt == null ? "New Study Chat" : prompt).replaceAll("\\s+", " ").trim();
        if (clean.isEmpty()) return "New Study Chat";
        return truncate(clean, 64);
    }

    private List<Turn> toRecentTurns(List<AiMessage> messages) {
        int start = Math.max(0, messages.size() - MAX_HISTORY_TURNS);
        List<Turn> turns = new ArrayList<>();
        for (int i = start; i < messages.size(); i++) {
            AiMessage m = messages.get(i);
            turns.add(new Turn(m.getRole().name(), m.getContent()));
        }
        return turns;
    }

    private AiMessage buildAssistantMessage(
            AiConversation conversation,
            AiTutorMode mode,
            TopicMatch topicMatch,
            AiProviderResponse aiResponse
    ) {
        AiMessage msg = new AiMessage(
                conversation, AiMessage.Role.ASSISTANT, aiResponse.text(), mode, false, null);
        msg.setDetectedTopic(topicMatch.topicName());
        msg.setWeakAreaTag(topicMatch.topicSlug());
        msg.setSuggestedVisualRoute(topicMatch.visualRoute());
        msg.setProvider(aiResponse.providerName());
        msg.setModel(aiResponse.modelName());
        msg.setPromptTokens(aiResponse.promptTokens());
        msg.setCompletionTokens(aiResponse.completionTokens());
        return msg;
    }

    private void recordTopicInsight(String studentKey, TopicMatch match, String question, boolean isWeakSignal) {
        if (match == null || "General Learning".equals(match.topicName())) {
            return;
        }
        String lower = question == null ? "" : question.toLowerCase(Locale.ROOT);
        boolean doubtSignal = isWeakSignal
                || lower.contains("mistake")
                || lower.contains("wrong")
                || lower.contains("confused")
                || lower.contains("don't understand")
                || lower.contains("didn't understand")
                || lower.contains("help")
                || lower.contains("hint")
                || lower.contains("why");

        AiTopicInsight insight = topicInsightRepository
                .findByStudentKeyAndTopicName(studentKey, match.topicName())
                .orElse(null);

        if (insight == null) {
            insight = new AiTopicInsight(
                    studentKey,
                    match.subject(),
                    match.topicName(),
                    match.topicSlug(),
                    truncate(question == null ? "" : question.replaceAll("\\s+", " ").trim(), 280)
            );
            insight.setWeaknessScore(doubtSignal ? 2 : 1);
        } else {
            insight.setQuestionCount(insight.getQuestionCount() + 1);
            insight.setWeaknessScore(insight.getWeaknessScore() + (doubtSignal ? 2 : 1));
            insight.setTopicSlug(match.topicSlug() != null ? match.topicSlug() : insight.getTopicSlug());
            insight.setLastQuestion(truncate(question == null ? "" : question.replaceAll("\\s+", " ").trim(), 280));
            insight.setUpdatedAt(Instant.now());
        }
        topicInsightRepository.save(insight);
    }

    private MessageDto toMessageDto(AiMessage msg, String visualLabel) {
        return new MessageDto(
                msg.getId(),
                msg.getRole().name(),
                msg.getContent(),
                msg.getTutorMode(),
                Boolean.TRUE.equals(msg.getHasImage()),
                msg.getImageMimeType(),
                msg.getDetectedTopic(),
                msg.getSuggestedVisualRoute(),
                visualLabel,
                msg.getProvider(),
                msg.getModel(),
                msg.getCreatedAt()
        );
    }

    private String sanitizeStudentKey(String raw) {
        if (raw == null || raw.isBlank()) return "guest-student";
        return raw.trim().replaceAll("[^a-zA-Z0-9_-]", "_").substring(0, Math.min(raw.trim().length(), 80));
    }

    private String safeIp(String ip) {
        return ip == null ? "local" : ip.trim();
    }

    private String truncate(String s, int max) {
        if (s == null) return "";
        return s.length() <= max ? s : s.substring(0, max - 1) + "…";
    }
}
