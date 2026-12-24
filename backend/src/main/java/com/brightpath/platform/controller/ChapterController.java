package com.brightpath.platform.controller;

import com.brightpath.platform.entity.Chapter;
import com.brightpath.platform.entity.Exercise;
import com.brightpath.platform.entity.Topic;
import com.brightpath.platform.repository.ChapterRepository;
import com.brightpath.platform.repository.ExerciseRepository;
import com.brightpath.platform.repository.TopicRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chapters")
public class ChapterController {

    private final ChapterRepository chapterRepository;
    private final TopicRepository topicRepository;
    private final ExerciseRepository exerciseRepository;

    public ChapterController(
            ChapterRepository chapterRepository,
            TopicRepository topicRepository,
            ExerciseRepository exerciseRepository) {
        this.chapterRepository = chapterRepository;
        this.topicRepository = topicRepository;
        this.exerciseRepository = exerciseRepository;
    }

    @GetMapping
    public List<Chapter> listClass10Chapters() {
        return chapterRepository.findByClassLevelOrderByChapterNumberAsc(10);
    }

    @GetMapping("/{slug}")
    public ResponseEntity<Map<String, Object>> getChapterDetail(@PathVariable String slug) {
        return chapterRepository.findBySlug(slug)
                .map(chapter -> {
                    List<Topic> topics = topicRepository.findByChapterSlugOrderByDisplayOrderAsc(slug);
                    List<Exercise> exercises = exerciseRepository.findByChapterSlugOrderByDisplayOrderAsc(slug);
                    return ResponseEntity.ok(Map.of(
                            "chapter", chapter,
                            "topics", topics,
                            "exercises", exercises
                    ));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
