package com.brightpath.platform.ai;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.concurrent.ConcurrentHashMap;

/**
 * In-memory per-client sliding-window rate limiter to protect AI endpoints and quotas.
 */
@Service
public class AiRateLimiterService {

    private static final long WINDOW_MS = 60_000L;

    private final AiProperties properties;
    private final ConcurrentHashMap<String, Deque<Long>> requestWindows = new ConcurrentHashMap<>();

    public AiRateLimiterService(AiProperties properties) {
        this.properties = properties;
    }

    public void checkRateLimit(String clientIdentifier) {
        int maxPerMinute = Math.max(1, properties.getRateLimit().getRequestsPerMinute());
        String key = (clientIdentifier == null || clientIdentifier.isBlank()) ? "anonymous" : clientIdentifier;
        long now = System.currentTimeMillis();
        long cutoff = now - WINDOW_MS;

        Deque<Long> deque = requestWindows.computeIfAbsent(key, k -> new ArrayDeque<>());
        synchronized (deque) {
            while (!deque.isEmpty() && deque.peekFirst() <= cutoff) {
                deque.pollFirst();
            }
            if (deque.size() >= maxPerMinute) {
                long oldest = deque.peekFirst();
                int retryAfterSec = (int) Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000.0));
                throw new AiServiceException(
                        HttpStatus.TOO_MANY_REQUESTS,
                        "RATE_LIMIT_EXCEEDED",
                        "Too many AI requests in a short time. Please wait " + retryAfterSec + " seconds before asking again.",
                        retryAfterSec
                );
            }
            deque.addLast(now);
        }
    }
}
