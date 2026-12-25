package com.brightpath.platform.ai;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Component
@ConfigurationProperties(prefix = "brightpath.ai")
public class AiProperties {

    private boolean enabled = true;
    private String provider = "groq";
    private long maxImageBytes = 5L * 1024L * 1024L;
    private final RateLimit rateLimit = new RateLimit();
    private final Gemini gemini = new Gemini();
    private final Groq groq = new Groq();

    public static class RateLimit {
        private int requestsPerMinute = 20;

        public int getRequestsPerMinute() { return requestsPerMinute; }
        public void setRequestsPerMinute(int requestsPerMinute) { this.requestsPerMinute = requestsPerMinute; }
    }

    public static class Groq {
        private String apiKey = "";
        private String model = "openai/gpt-oss-120b";
        private String visionModel = "qwen/qwen3.8-27b";
        private String baseUrl = "https://api.groq.com/openai/v1";

        public String getApiKey() { return apiKey; }
        public void setApiKey(String apiKey) { this.apiKey = apiKey; }
        public String getModel() { return model; }
        public void setModel(String model) { this.model = model; }
        public String getVisionModel() { return visionModel; }
        public void setVisionModel(String visionModel) { this.visionModel = visionModel; }
        public String getBaseUrl() { return baseUrl; }
        public void setBaseUrl(String baseUrl) { this.baseUrl = baseUrl; }
    }

    public static class Gemini {
        public static final String DEFAULT_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";
        public static final String DEFAULT_VERTEX_EXPRESS_BASE_URL = "https://aiplatform.googleapis.com/v1/publishers/google";

        private String apiKey = "";
        private String model = "gemini-2.5-flash";
        private String baseUrl = DEFAULT_BASE_URL;
        private String vertexExpressBaseUrl = DEFAULT_VERTEX_EXPRESS_BASE_URL;

        public String getApiKey() { return apiKey; }
        public void setApiKey(String apiKey) { this.apiKey = apiKey; }
        public String getModel() { return model; }
        public void setModel(String model) { this.model = model; }
        public String getBaseUrl() { return baseUrl; }
        public void setBaseUrl(String baseUrl) { this.baseUrl = baseUrl; }
        public String getVertexExpressBaseUrl() { return vertexExpressBaseUrl; }
        public void setVertexExpressBaseUrl(String vertexExpressBaseUrl) { this.vertexExpressBaseUrl = vertexExpressBaseUrl; }
    }

    public boolean isEnabled() { return enabled; }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }
    public String getProvider() { return provider; }
    public void setProvider(String provider) { this.provider = provider; }
    public long getMaxImageBytes() { return maxImageBytes; }
    public void setMaxImageBytes(long maxImageBytes) { this.maxImageBytes = maxImageBytes; }
    public RateLimit getRateLimit() { return rateLimit; }
    public Gemini getGemini() { return gemini; }
    public Groq getGroq() { return groq; }
}
