package com.brightpath.platform.controller;

import com.brightpath.platform.ai.AiAssistantService;
import com.brightpath.platform.ai.AiDtos.*;
import com.brightpath.platform.entity.AiTutorMode;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiDoubtController {

    private final AiAssistantService aiAssistantService;

    public AiDoubtController(AiAssistantService aiAssistantService) {
        this.aiAssistantService = aiAssistantService;
    }

    @GetMapping("/status")
    public StatusDto status() {
        return aiAssistantService.getStatus();
    }

    @PostMapping("/chat")
    public ChatResponseDto chat(@Valid @RequestBody ChatRequest req, HttpServletRequest httpReq) {
        return aiAssistantService.chat(req, resolveClientIp(httpReq));
    }

    @PostMapping("/ask")
    public ChatResponseDto askCompatibility(@Valid @RequestBody ChatRequest req, HttpServletRequest httpReq) {
        return aiAssistantService.chat(req, resolveClientIp(httpReq));
    }

    @PostMapping(value = "/image-question", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ChatResponseDto solveImageQuestion(
            @RequestPart("file") MultipartFile file,
            @RequestParam(value = "prompt", required = false) String prompt,
            @RequestParam(value = "studentKey", defaultValue = "guest-student") String studentKey,
            @RequestParam(value = "conversationId", required = false) String conversationId,
            @RequestParam(value = "mode", defaultValue = "MATHS") AiTutorMode mode,
            @RequestParam(value = "hintOnly", defaultValue = "false") boolean hintOnly,
            @RequestParam(value = "pageContext", required = false) String pageContext,
            @RequestParam(value = "clientProgressSummary", required = false) String clientProgressSummary,
            HttpServletRequest httpReq
    ) {
        return aiAssistantService.solveImageQuestion(
                file,
                prompt,
                studentKey,
                conversationId,
                mode,
                hintOnly,
                pageContext,
                clientProgressSummary,
                resolveClientIp(httpReq)
        );
    }

    @PostMapping("/regenerate")
    public ChatResponseDto regenerate(@Valid @RequestBody RegenerateRequest req, HttpServletRequest httpReq) {
        return aiAssistantService.regenerateLastAnswer(req, resolveClientIp(httpReq));
    }

    @GetMapping("/history")
    public HistoryListResponseDto getHistory(
            @RequestParam(value = "studentKey", defaultValue = "guest-student") String studentKey
    ) {
        return aiAssistantService.getHistory(studentKey);
    }

    @GetMapping("/history/{conversationId}")
    public ConversationDetailDto getConversation(
            @PathVariable String conversationId,
            @RequestParam(value = "studentKey", defaultValue = "guest-student") String studentKey
    ) {
        return aiAssistantService.getConversationDetail(conversationId, studentKey);
    }

    @DeleteMapping("/history/{conversationId}")
    public ResponseEntity<Map<String, Object>> deleteConversation(
            @PathVariable String conversationId,
            @RequestParam(value = "studentKey", defaultValue = "guest-student") String studentKey
    ) {
        aiAssistantService.deleteConversation(conversationId, studentKey);
        return ResponseEntity.ok(Map.of("deleted", true, "conversationId", conversationId));
    }

    @DeleteMapping("/history")
    public ResponseEntity<Map<String, Object>> clearAllHistory(
            @RequestParam(value = "studentKey", defaultValue = "guest-student") String studentKey
    ) {
        aiAssistantService.deleteAllHistory(studentKey);
        return ResponseEntity.ok(Map.of("cleared", true));
    }

    @GetMapping("/insights")
    public SmartInsightsDto insights(
            @RequestParam(value = "studentKey", defaultValue = "guest-student") String studentKey
    ) {
        return aiAssistantService.buildSmartInsights(studentKey);
    }

    private String resolveClientIp(HttpServletRequest req) {
        String forwarded = req.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return req.getRemoteAddr();
    }
}
