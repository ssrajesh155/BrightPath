package com.brightpath.platform.repository;

import com.brightpath.platform.entity.Exercise;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExerciseRepository extends JpaRepository<Exercise, Long> {
    List<Exercise> findByChapterSlugOrderByDisplayOrderAsc(String chapterSlug);
}
