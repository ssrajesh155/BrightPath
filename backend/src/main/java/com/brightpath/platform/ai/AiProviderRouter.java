package com.brightpath.platform.ai;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Component
public class AiProviderRouter {

    private final AiProperties properties;
    private final Map<String, AiProvider> providersByName;

    public AiProviderRouter(AiProperties properties, List<AiProvider> providers) {
        this.properties = properties;
        this.providersByName = providers.stream()
                .collect(Collectors.toMap(
                        p -> p.getProviderName().toLowerCase(Locale.ROOT),
                        Function.identity()
                ));
    }

    public AiProvider getActiveProvider() {
        String key = properties.getProvider() == null
                ? "gemini"
                : properties.getProvider().trim().toLowerCase(Locale.ROOT);
        AiProvider provider = providersByName.get(key);
        if (provider == null) {
            throw new AiServiceException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "AI_PROVIDER_NOT_FOUND",
                    "Configured AI provider '" + key + "' is not registered."
            );
        }
        return provider;
    }
}
