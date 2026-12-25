package com.brightpath.platform;

import com.brightpath.platform.ai.AiProperties;
import com.brightpath.platform.ai.AiProvider;
import com.brightpath.platform.ai.AiProviderRouter;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpServer;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.atomic.AtomicReference;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AiAgentIntegrationTest {

    private static HttpServer mockGeminiServer;
    private static final AtomicReference<String> lastGeminiRequestBody = new AtomicReference<>("");
    private static final AtomicReference<String> lastApiKeyHeader = new AtomicReference<>("");

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private AiProperties aiProperties;

    @Autowired
    private AiProviderRouter providerRouter;

    @BeforeAll
    static void startMockGemini() throws IOException {
        mockGeminiServer = HttpServer.create(new InetSocketAddress(0), 0);
        mockGeminiServer.createContext("/", exchange -> {
            lastApiKeyHeader.set(exchange.getRequestHeaders().getFirst("x-goog-api-key"));
            String reqBody = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
            lastGeminiRequestBody.set(reqBody);

            String replyText = reqBody.contains("inlineData")
                    ? "What I read from your image: $2x + 5 = 15$. Step 1: Subtract 5 to get $2x = 10$. Step 2: $x = 5$."
                    : "Step 1: Recall $a = bq + r$. Here $\\\\text{HCF}(135, 225) = 45$.";

            String responseJson = """
                    {
                      "candidates": [
                        {
                          "content": {
                            "parts": [
                              { "text": "%s" }
                            ]
                          }
                        }
                      ],
                      "usageMetadata": {
                        "promptTokenCount": 42,
                        "candidatesTokenCount": 28
                      }
                    }
                    """.formatted(replyText.replace("\"", "\\\""));

            byte[] out = responseJson.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().add("Content-Type", "application/json");
            exchange.sendResponseHeaders(200, out.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(out);
            }
        });
        mockGeminiServer.start();
    }

    @AfterAll
    static void stopMockGemini() {
        if (mockGeminiServer != null) {
            mockGeminiServer.stop(0);
        }
    }

    @DynamicPropertySource
    static void registerProps(DynamicPropertyRegistry registry) {
        registry.add("brightpath.ai.gemini.base-url",
                () -> "http://localhost:" + mockGeminiServer.getAddress().getPort() + "/v1beta");
    }

    @Test
    void fullAiChatHistoryRegenerateAndSmartInsightsFlow() throws Exception {
        mockMvc.perform(get("/api/ai/status"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.enabled").value(true))
                .andExpect(jsonPath("$.configured").value(true))
                .andExpect(jsonPath("$.provider").value("gemini"));

        String chatPayload = """
                {
                  "studentKey": "student_test_1",
                  "message": "How do I find HCF of 135 and 225 using Euclid's division algorithm?",
                  "mode": "MATHS",
                  "hintOnly": true,
                  "pageContext": "Exercise 1.1 Q1"
                }
                """;

        MvcResult chatResult = mockMvc.perform(post("/api/ai/chat")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(chatPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.conversationId").isNotEmpty())
                .andExpect(jsonPath("$.assistantMessage.suggestedVisualRoute")
                        .value("/classes/class-10/mathematics/real-numbers/topics/euclids-division-lemma"))
                .andExpect(jsonPath("$.smartInsights.recentlyAsked").isNotEmpty())
                .andReturn();

        assertThat(lastApiKeyHeader.get()).isEqualTo("test-gemini-key-123");
        assertThat(lastGeminiRequestBody.get()).contains("HINT MODE IS ON");

        JsonNode chatJson = objectMapper.readTree(chatResult.getResponse().getContentAsString());
        String conversationId = chatJson.get("conversationId").asText();

        // Regenerate answer
        String regenPayload = """
                {
                  "conversationId": "%s",
                  "studentKey": "student_test_1",
                  "mode": "MATHS"
                }
                """.formatted(conversationId);
        mockMvc.perform(post("/api/ai/regenerate")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(regenPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.assistantMessage.content").isNotEmpty());

        // History list & detail
        mockMvc.perform(get("/api/ai/history").param("studentKey", "student_test_1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.conversations[0].conversationId").value(conversationId))
                .andExpect(jsonPath("$.smartInsights.weakTopics[0].topicSlug").value("euclids-division-lemma"));

        mockMvc.perform(get("/api/ai/history/" + conversationId).param("studentKey", "student_test_1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.messages.length()").value(3));

        // Delete conversation
        mockMvc.perform(delete("/api/ai/history/" + conversationId).param("studentKey", "student_test_1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.deleted").value(true));
    }

    @Test
    void scienceModeAndImageUploadValidationWork() throws Exception {
        String sciPayload = """
                {
                  "studentKey": "student_test_2",
                  "message": "Why should we balance chemical equations cleanly without changing subscripts?",
                  "mode": "SCIENCE"
                }
                """;
        mockMvc.perform(post("/api/ai/chat")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(sciPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.assistantMessage.suggestedVisualRoute")
                        .value("/classes/class-10/science/chemical-reactions-and-equations/topics/balancing-chemical-equations"));

        // Valid PNG signature
        byte[] validPng = new byte[]{(byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x01};
        MockMultipartFile pngFile = new MockMultipartFile("file", "problem.png", "image/png", validPng);

        mockMvc.perform(multipart("/api/ai/image-question")
                        .file(pngFile)
                        .param("studentKey", "student_test_2")
                        .param("mode", "MATHS")
                        .param("prompt", "Solve this equation from my notebook"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.userMessage.hasImage").value(true))
                .andExpect(jsonPath("$.assistantMessage.content").value(org.hamcrest.Matchers.containsString("2x + 5 = 15")));

        // Fake image bytes spoofed as image/png must fail validation
        MockMultipartFile fakePng = new MockMultipartFile("file", "fake.png", "image/png", "not-an-image".getBytes());
        mockMvc.perform(multipart("/api/ai/image-question")
                        .file(fakePng)
                        .param("studentKey", "student_test_2"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("INVALID_IMAGE_SIGNATURE"));
    }

    @Test
    void missingApiKeyReturnsSafe503WithoutLeakingSecrets() throws Exception {
        String originalKey = aiProperties.getGemini().getApiKey();
        try {
            aiProperties.getGemini().setApiKey("");
            mockMvc.perform(post("/api/ai/chat")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {
                                      "studentKey": "student_test_3",
                                      "message": "What is Euclid's division lemma?",
                                      "mode": "MATHS"
                                    }
                                    """))
                    .andExpect(status().isServiceUnavailable())
                    .andExpect(jsonPath("$.code").value("AI_NOT_CONFIGURED"));
        } finally {
            aiProperties.getGemini().setApiKey(originalKey);
        }
    }

    @Test
    void rateLimitingProtectsAiEndpointsWith429() throws Exception {
        int originalLimit = aiProperties.getRateLimit().getRequestsPerMinute();
        try {
            aiProperties.getRateLimit().setRequestsPerMinute(1);
            String payload = """
                    {
                      "studentKey": "rate_limit_student",
                      "message": "Explain photosynthesis simply",
                      "mode": "SCIENCE"
                    }
                    """;
            mockMvc.perform(post("/api/ai/chat")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(payload))
                    .andExpect(status().isOk());

            mockMvc.perform(post("/api/ai/chat")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(payload))
                    .andExpect(status().isTooManyRequests())
                    .andExpect(header().exists("Retry-After"))
                    .andExpect(jsonPath("$.code").value("RATE_LIMIT_EXCEEDED"));
        } finally {
            aiProperties.getRateLimit().setRequestsPerMinute(originalLimit);
        }
    }

    @Test
    void groqProviderCanBeSelectedAndCallsOpenAiCompatibleEndpoint() throws Exception {
        String originalProvider = aiProperties.getProvider();
        String originalGroqKey = aiProperties.getGroq().getApiKey();
        String originalGroqBase = aiProperties.getGroq().getBaseUrl();

        HttpServer groqMock = HttpServer.create(new InetSocketAddress(0), 0);
        AtomicReference<String> authHdr = new AtomicReference<>("");
        groqMock.createContext("/", exchange -> {
            authHdr.set(exchange.getRequestHeaders().getFirst("Authorization"));
            String resp = """
                    {
                      "choices": [
                        { "message": { "content": "Step 1: Groq tutor ready with $a = bq + r$." } }
                      ],
                      "usage": { "prompt_tokens": 18, "completion_tokens": 12 }
                    }
                    """;
            byte[] out = resp.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().add("Content-Type", "application/json");
            exchange.sendResponseHeaders(200, out.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(out);
            }
        });
        groqMock.start();

        try {
            aiProperties.setProvider("groq");
            aiProperties.getGroq().setApiKey("gsk_test_123");
            aiProperties.getGroq().setBaseUrl("http://localhost:" + groqMock.getAddress().getPort() + "/openai/v1");

            AiProvider active = providerRouter.getActiveProvider();
            assertThat(active.getProviderName()).isEqualTo("groq");
            assertThat(active.isConfigured()).isTrue();

            mockMvc.perform(post("/api/ai/chat")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {
                                      "studentKey": "groq_test_student",
                                      "message": "Explain Euclid division lemma simply",
                                      "mode": "MATHS"
                                    }
                                    """))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.assistantMessage.provider").value("groq"))
                    .andExpect(jsonPath("$.assistantMessage.content").value("Step 1: Groq tutor ready with $a = bq + r$."));

            assertThat(authHdr.get()).isEqualTo("Bearer gsk_test_123");
        } finally {
            groqMock.stop(0);
            aiProperties.setProvider(originalProvider);
            aiProperties.getGroq().setApiKey(originalGroqKey);
            aiProperties.getGroq().setBaseUrl(originalGroqBase);
        }
    }
}
