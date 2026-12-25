package com.brightpath.platform.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

import java.util.*;

@Component
public class GeminiAiProvider implements AiProvider {

    private static final Logger log = LoggerFactory.getLogger(GeminiAiProvider.class);

    private final AiProperties properties;
    private final RestClient restClient;
    private final ObjectMapper objectMapper;

    public GeminiAiProvider(AiProperties properties, RestClient.Builder restClientBuilder, ObjectMapper objectMapper) {
        this.properties = properties;
        this.restClient = restClientBuilder.build();
        this.objectMapper = objectMapper;
    }

    @Override
    public String getProviderName() {
        return "gemini";
    }

    @Override
    public String getModelName() {
        return properties.getGemini().getModel();
    }

    @Override
    public boolean isConfigured() {
        String key = properties.getGemini().getApiKey();
        return properties.isEnabled() && key != null && !key.isBlank();
    }

    @Override
    public AiProviderResponse generate(AiProviderRequest request) {
        if (!properties.isEnabled()) {
            throw new AiServiceException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "AI_DISABLED",
                    "BrightPath AI Assistant is currently disabled on the server."
            );
        }

        String apiKey = properties.getGemini().getApiKey();
        if (apiKey == null || apiKey.isBlank()) {
            throw new AiServiceException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "AI_NOT_CONFIGURED",
                    "GEMINI_API_KEY is not configured on the backend server. Add your Google Gemini API key to start chatting."
            );
        }

        String trimmedKey = apiKey.trim();
        String configuredBase = properties.getGemini().getBaseUrl().replaceAll("/+$", "");
        boolean isVertexExpressKey = trimmedKey.startsWith("AQ.");
        boolean usingDefaultBase = AiProperties.Gemini.DEFAULT_BASE_URL.equals(configuredBase);
        String baseUrl = (isVertexExpressKey && usingDefaultBase)
                ? properties.getGemini().getVertexExpressBaseUrl().replaceAll("/+$", "")
                : configuredBase;

        String model = properties.getGemini().getModel();
        String endpoint = baseUrl + "/models/" + model + ":generateContent";

        Map<String, Object> body = buildRequestBody(request);
        long startNs = System.nanoTime();

        try {
            JsonNode root = restClient.post()
                    .uri(endpoint)
                    .contentType(MediaType.APPLICATION_JSON)
                    .header("x-goog-api-key", trimmedKey)
                    .body(body)
                    .retrieve()
                    .body(JsonNode.class);

            long elapsedMs = (System.nanoTime() - startNs) / 1_000_000L;
            if (root == null) {
                throw new AiServiceException(HttpStatus.BAD_GATEWAY, "GEMINI_EMPTY_RESPONSE",
                        "Gemini returned an empty response. Please try again.");
            }

            JsonNode blockReason = root.path("promptFeedback").path("blockReason");
            if (!blockReason.isMissingNode() && !blockReason.asText("").isBlank()) {
                throw new AiServiceException(
                        HttpStatus.BAD_REQUEST,
                        "CONTENT_BLOCKED",
                        "I could not answer that request safely (" + blockReason.asText() + "). Please rephrase your study question."
                );
            }

            String text = extractText(root);
            if (text.isBlank()) {
                throw new AiServiceException(HttpStatus.BAD_GATEWAY, "GEMINI_NO_TEXT",
                        "The AI model returned no explanation text. Please try asking again or rephrasing.");
            }

            JsonNode usage = root.path("usageMetadata");
            Integer promptTokens = usage.has("promptTokenCount") ? usage.get("promptTokenCount").asInt() : null;
            Integer completionTokens = usage.has("candidatesTokenCount") ? usage.get("candidatesTokenCount").asInt() : null;

            log.info("AI usage provider={} model={} latencyMs={} promptTokens={} completionTokens={}",
                    getProviderName(), model, elapsedMs, promptTokens, completionTokens);

            return new AiProviderResponse(text, getProviderName(), model, promptTokens, completionTokens);
        } catch (RestClientResponseException ex) {
            int statusCode = ex.getStatusCode().value();
            log.warn("Gemini API error status={} model={}", statusCode, model);
            if (statusCode == 401 || statusCode == 403) {
                String upstreamDetail = extractUpstreamErrorMessage(ex.getResponseBodyAsString());
                String safeMsg = (upstreamDetail != null && upstreamDetail.contains("has not been used in project"))
                        ? upstreamDetail
                        : "Gemini API authentication failed. Please check that GEMINI_API_KEY is valid and the Gemini/Vertex AI API is enabled.";
                throw new AiServiceException(HttpStatus.BAD_GATEWAY, "GEMINI_AUTH_ERROR", safeMsg);
            }
            if (statusCode == 429) {
                throw new AiServiceException(HttpStatus.TOO_MANY_REQUESTS, "UPSTREAM_RATE_LIMIT",
                        "Gemini API quota or rate limit was reached. Please wait a few seconds and try again.", 15);
            }
            if (statusCode == 400) {
                throw new AiServiceException(HttpStatus.BAD_REQUEST, "GEMINI_BAD_REQUEST",
                        "The question or image could not be processed by Gemini. Try a clearer image or shorter prompt.");
            }
            throw new AiServiceException(HttpStatus.BAD_GATEWAY, "GEMINI_UPSTREAM_ERROR",
                    "The Gemini service encountered a temporary error (" + statusCode + "). Please try again.");
        } catch (ResourceAccessException ex) {
            log.warn("Gemini connection failure: {}", ex.getMessage());
            throw new AiServiceException(HttpStatus.GATEWAY_TIMEOUT, "GEMINI_UNREACHABLE",
                    "Could not connect to Google Gemini API. Check internet access on the backend server.");
        }
    }

    private Map<String, Object> buildRequestBody(AiProviderRequest request) {
        Map<String, Object> payload = new LinkedHashMap<>();

        if (request.systemInstruction() != null && !request.systemInstruction().isBlank()) {
            payload.put("systemInstruction", Map.of(
                    "parts", List.of(Map.of("text", request.systemInstruction()))
            ));
        }

        List<Map<String, Object>> contents = new ArrayList<>();
        if (request.history() != null) {
            for (Turn turn : request.history()) {
                if (turn.text() == null || turn.text().isBlank()) continue;
                String geminiRole = "ASSISTANT".equalsIgnoreCase(turn.role()) || "model".equalsIgnoreCase(turn.role())
                        ? "model"
                        : "user";
                contents.add(Map.of(
                        "role", geminiRole,
                        "parts", List.of(Map.of("text", turn.text()))
                ));
            }
        }

        List<Map<String, Object>> userParts = new ArrayList<>();
        if (request.imageBytes() != null && request.imageBytes().length > 0) {
            String base64 = Base64.getEncoder().encodeToString(request.imageBytes());
            userParts.add(Map.of(
                    "inlineData", Map.of(
                            "mimeType", request.imageMimeType(),
                            "data", base64
                    )
            ));
        }
        userParts.add(Map.of("text", request.userText()));
        contents.add(Map.of("role", "user", "parts", userParts));

        payload.put("contents", contents);
        payload.put("generationConfig", Map.of(
                "temperature", request.temperature(),
                "maxOutputTokens", 2048
        ));
        return payload;
    }

    private String extractText(JsonNode root) {
        JsonNode candidates = root.path("candidates");
        if (!candidates.isArray() || candidates.isEmpty()) {
            return "";
        }
        JsonNode parts = candidates.get(0).path("content").path("parts");
        if (!parts.isArray()) {
            return "";
        }
        StringBuilder sb = new StringBuilder();
        for (JsonNode part : parts) {
            String t = part.path("text").asText("");
            if (!t.isEmpty()) {
                if (!sb.isEmpty()) sb.append("\n");
                sb.append(t);
            }
        }
        return sb.toString().trim();
    }

    private String extractUpstreamErrorMessage(String body) {
        if (body == null || body.isBlank()) return null;
        try {
            JsonNode node = objectMapper.readTree(body);
            String msg = node.path("error").path("message").asText("");
            return msg.isBlank() ? null : msg;
        } catch (Exception ignored) {
            return null;
        }
    }
}
