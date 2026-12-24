package com.brightpath.platform.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "student_progress")
public class StudentProgress {

    public enum ItemType { TOPIC, QUESTION }
    public enum Status { NOT_STARTED, IN_PROGRESS, COMPLETED }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_key", nullable = false, length = 80)
    private String studentKey;

    @Enumerated(EnumType.STRING)
    @Column(name = "item_type", nullable = false, length = 20)
    private ItemType itemType;

    @Column(name = "item_code", nullable = false, length = 80)
    private String itemCode;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Status status;

    @Column(name = "last_step_index", nullable = false)
    private Integer lastStepIndex;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public StudentProgress() {}

    public StudentProgress(String studentKey, ItemType itemType, String itemCode, Status status, Integer lastStepIndex) {
        this.studentKey = studentKey;
        this.itemType = itemType;
        this.itemCode = itemCode;
        this.status = status;
        this.lastStepIndex = lastStepIndex;
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public String getStudentKey() { return studentKey; }
    public ItemType getItemType() { return itemType; }
    public String getItemCode() { return itemCode; }
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; this.updatedAt = Instant.now(); }
    public Integer getLastStepIndex() { return lastStepIndex; }
    public void setLastStepIndex(Integer lastStepIndex) { this.lastStepIndex = lastStepIndex; this.updatedAt = Instant.now(); }
    public Instant getUpdatedAt() { return updatedAt; }
}
