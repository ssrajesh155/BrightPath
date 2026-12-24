package com.brightpath.platform.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Future AI Doubt-Solving module contract.
 * Intentionally unimplemented in Milestone 1 (no paid AI API integrated yet).
 */
@RestController
@RequestMapping("/api/ai")
public class AiDoubtController {

    @GetMapping("/status")
    public Map<String, Object> status() {
        return Map.of(
                "enabled", false,
                "message", "AI Doubt Solving is planned for a future release after core chapter content is verified."
        );
    }

    @PostMapping("/ask")
    public ResponseEntity<Map<String, Object>> ask() {
        return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED)
                .body(Map.of(
                        "enabled", false,
                        "error", "AI Doubt Solving module is not enabled yet."
                ));
    }
}
