package com.brightpath.platform.controller;

import com.brightpath.platform.entity.StudentProgress;
import com.brightpath.platform.repository.StudentProgressRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    public record ProgressRequest(
            @NotBlank String studentKey,
            @NotNull StudentProgress.ItemType itemType,
            @NotBlank String itemCode,
            @NotNull StudentProgress.Status status,
            @Min(0) int lastStepIndex
    ) {}

    private final StudentProgressRepository progressRepository;

    public ProgressController(StudentProgressRepository progressRepository) {
        this.progressRepository = progressRepository;
    }

    @GetMapping("/{studentKey}")
    public List<StudentProgress> getProgress(@PathVariable String studentKey) {
        return progressRepository.findByStudentKey(studentKey);
    }

    @PutMapping
    public StudentProgress upsertProgress(@Valid @RequestBody ProgressRequest req) {
        StudentProgress entry = progressRepository
                .findByStudentKeyAndItemTypeAndItemCode(req.studentKey(), req.itemType(), req.itemCode())
                .orElseGet(() -> new StudentProgress(
                        req.studentKey(), req.itemType(), req.itemCode(), req.status(), req.lastStepIndex()));
        entry.setStatus(req.status());
        entry.setLastStepIndex(req.lastStepIndex());
        return progressRepository.save(entry);
    }
}
