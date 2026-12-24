package com.brightpath.platform.controller;

import com.brightpath.platform.entity.Question;
import com.brightpath.platform.entity.QuestionStep;
import com.brightpath.platform.repository.QuestionRepository;
import com.brightpath.platform.repository.QuestionStepRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/exercises")
public class ExerciseController {

    private final QuestionRepository questionRepository;
    private final QuestionStepRepository stepRepository;

    public ExerciseController(QuestionRepository questionRepository, QuestionStepRepository stepRepository) {
        this.questionRepository = questionRepository;
        this.stepRepository = stepRepository;
    }

    @GetMapping("/{exerciseSlug}/questions")
    public List<Question> listQuestions(@PathVariable String exerciseSlug) {
        return questionRepository.findByExerciseSlugOrderByDisplayOrderAsc(exerciseSlug);
    }

    @GetMapping("/questions/{questionCode}")
    public ResponseEntity<Map<String, Object>> getQuestion(@PathVariable String questionCode) {
        return questionRepository.findByQuestionCode(questionCode)
                .map(question -> {
                    List<QuestionStep> steps = stepRepository.findByQuestionIdOrderByStepOrderAsc(question.getId());
                    return ResponseEntity.ok(Map.of(
                            "question", question,
                            "steps", steps
                    ));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
