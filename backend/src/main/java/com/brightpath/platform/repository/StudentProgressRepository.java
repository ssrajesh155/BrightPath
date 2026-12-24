package com.brightpath.platform.repository;

import com.brightpath.platform.entity.StudentProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface StudentProgressRepository extends JpaRepository<StudentProgress, Long> {
    List<StudentProgress> findByStudentKey(String studentKey);
    Optional<StudentProgress> findByStudentKeyAndItemTypeAndItemCode(
            String studentKey, StudentProgress.ItemType itemType, String itemCode);
}
