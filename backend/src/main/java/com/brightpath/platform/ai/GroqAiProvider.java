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
public class GroqAiProvider implements AiProvider {

    private static final Logger log = LoggerFactory.getLogger(GroqAiProvider.class);

    private final AiProperties properties;
    private final RestClient restClient;
    private final ObjectMapper objectMapper;

    public GroqAiProvider(
            AiProperties properties,
            RestClient.Builder restClientBuilder,
            ObjectMapper objectMapper
    ) {
        this.properties = properties;
        this.restClient = restClientBuilder.build();
        this.objectMapper = objectMapper;
    }

    @Override
    public String getProviderName() {
        return "groq";
    }

    @Override
    public String getModelName() {
        return properties.getGroq().getModel();
    }

    @Override
    public boolean isConfigured() {
        String key = properties.getGroq().getApiKey();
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

        String apiKey = properties.getGroq().getApiKey();
        if (apiKey == null || apiKey.isBlank()) {
            throw new AiServiceException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "AI_NOT_CONFIGURED",
                    "GROQ_API_KEY is not configured on the backend server. Add your Groq API key to start chatting."
            );
        }

        boolean hasImage = request.imageBytes() != null && request.imageBytes().length > 0;
        String activeModel = hasImage
                ? properties.getGroq().getVisionModel()
                : properties.getGroq().getModel();

        String baseUrl = properties.getGroq().getBaseUrl().replaceAll("/+$", "");
        String endpoint = baseUrl + "/chat/completions";

        Map<String, Object> body = buildRequestBody(request, activeModel, hasImage);
        long startNs = System.nanoTime();

        try {
            JsonNode root = restClient.post()
                    .uri(endpoint)
                    .contentType(MediaType.APPLICATION_JSON)
                    .header("Authorization", "Bearer " + apiKey.trim())
                    .body(body)
                    .retrieve()
                    .body(JsonNode.class);

            long elapsedMs = (System.nanoTime() - startNs) / 1_000_000L;
            if (root == null) {
                throw new AiServiceException(HttpStatus.BAD_GATEWAY, "GROQ_EMPTY_RESPONSE",
                        "Groq returned an empty response. Please try again.");
            }

            String rawText = root.path("choices").path(0).path("message").path("content").asText("");
            String text = stripReasoningTags(rawText);
            if (text.isBlank()) {
                throw new AiServiceException(HttpStatus.BAD_GATEWAY, "GROQ_NO_TEXT",
                        "The AI model returned no explanation text. Please try asking again.");
            }

            JsonNode usage = root.path("usage");
            Integer promptTokens = usage.has("prompt_tokens") ? usage.get("prompt_tokens").asInt() : null;
            Integer completionTokens = usage.has("completion_tokens") ? usage.get("completion_tokens").asInt() : null;

            log.info("AI usage provider={} model={} latencyMs={} promptTokens={} completionTokens={}",
                    getProviderName(), activeModel, elapsedMs, promptTokens, completionTokens);

            return new AiProviderResponse(text, getProviderName(), activeModel, promptTokens, completionTokens);
        } catch (RestClientResponseException ex) {
            int statusCode = ex.getStatusCode().value();
            log.warn("Groq API error status={} model={}", statusCode, activeModel);
            String upstreamDetail = extractErrorMessage(ex.getResponseBodyAsString());

            if (statusCode == 401 || statusCode == 403) {
                throw new AiServiceException(HttpStatus.BAD_GATEWAY, "GROQ_AUTH_ERROR",
                        "Groq API authentication failed. Please check that GROQ_API_KEY is valid on the backend.");
            }
            if (statusCode == 429) {
                throw new AiServiceException(HttpStatus.TOO_MANY_REQUESTS, "UPSTREAM_RATE_LIMIT",
                        "Groq API rate limit reached. Please wait a few seconds and try again.", 10);
            }
            if (statusCode == 400) {
                String msg = (upstreamDetail != null && !upstreamDetail.isBlank())
                        ? upstreamDetail
                        : "The question or image could not be processed by Groq. Try a clearer image (at least 32x32 pixels) or shorter prompt.";
                throw new AiServiceException(HttpStatus.BAD_REQUEST, "GROQ_BAD_REQUEST", msg);
            }
            throw new AiServiceException(HttpStatus.BAD_GATEWAY, "GROQ_UPSTREAM_ERROR",
                    "The Groq AI service encountered a temporary error (" + statusCode + "). Please try again.");
        } catch (ResourceAccessException ex) {
            log.warn("Groq connection failure: {}", ex.getMessage());
            throw new AiServiceException(HttpStatus.GATEWAY_TIMEOUT, "GROQ_UNREACHABLE",
                    "Could not connect to Groq API. Check internet access on the backend server.");
        }
    }

    private Map<String, Object> buildRequestBody(AiProviderRequest request, String model, boolean hasImage) {
        List<Map<String, Object>> messages = new ArrayList<>();

        if (request.systemInstruction() != null && !request.systemInstruction().isBlank()) {
            messages.add(Map.of(
                    "role", "system",
                    "content", request.systemInstruction()
            ));
        }

        if (request.history() != null) {
            for (Turn turn : request.history()) {
                if (turn.text() == null || turn.text().isBlank()) continue;
                String role = "ASSISTANT".equalsIgnoreCase(turn.role()) || "model".equalsIgnoreCase(turn.role())
                        ? "assistant"
                        : "user";
                messages.add(Map.of(
                        "role", role,
                        "content", turn.text()
                ));
            }
        }

        if (hasImage) {
            String base64 = Base64.getEncoder().encodeToString(request.imageBytes());
            String dataUri = "data:" + request.imageMimeType() + ";base64," + base64;
            messages.add(Map.of(
                    "role", "user",
                    "content", List.of(
                            Map.of("type", "text", "text", request.userText()),
                            Map.of("type", "image_url", "image_url", Map.of("url", dataUri))
                    )
            ));
        } else {
            messages.add(Map.of(
                    "role", "user",
                    "content", request.userText()
            ));
        }

        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("model", model);
        payload.put("messages", messages);
        payload.put("temperature", request.temperature());
        payload.put("max_tokens", 2048);
        return payload;
    }

    private String stripReasoningTags(String raw) {
        if (raw == null) return "";
        return raw.replaceAll("(?s)<think>.*?</think>", "").trim();
    }

    private String extractErrorMessage(String body) {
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
