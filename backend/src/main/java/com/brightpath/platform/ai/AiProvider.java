package com.brightpath.platform.ai;

import java.util.List;

/**
 * Provider-agnostic AI request & contract so alternative providers
 * (OpenAI, Claude, local LLMs) can be plugged in without modifying callers.
 */
public interface AiProvider {

    record Turn(String role, String text) {}

    record AiProviderRequest(
            String systemInstruction,
            List<Turn> history,
            String userText,
            byte[] imageBytes,
            String imageMimeType,
            double temperature
    ) {}

    record AiProviderResponse(
            String text,
            String providerName,
            String modelName,
            Integer promptTokens,
            Integer completionTokens
    ) {}

    String getProviderName();

    String getModelName();

    boolean isConfigured();

    AiProviderResponse generate(AiProviderRequest request);
}
