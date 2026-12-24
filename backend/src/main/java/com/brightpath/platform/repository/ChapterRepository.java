package com.brightpath.platform.repository;

import com.brightpath.platform.entity.Chapter;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ChapterRepository extends JpaRepository<Chapter, Long> {
    List<Chapter> findByClassLevelOrderByChapterNumberAsc(Integer classLevel);
    Optional<Chapter> findBySlug(String slug);
}
