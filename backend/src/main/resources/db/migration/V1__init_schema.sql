-- BrightPath MySQL Schema (V1)
-- Supports multi-chapter Class 10 Mathematics, topics, NCERT exercises,
-- synchronised solution steps, student progress tracking, and practice attempts.

CREATE TABLE chapters (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    slug            VARCHAR(80)  NOT NULL UNIQUE,
    chapter_number  INT          NOT NULL,
    subject         VARCHAR(60)  NOT NULL DEFAULT 'Mathematics',
    class_level     INT          NOT NULL DEFAULT 10,
    title           VARCHAR(160) NOT NULL,
    edition         VARCHAR(60)  NOT NULL DEFAULT 'NCERT Full Edition',
    summary         TEXT         NOT NULL,
    is_published    BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE topics (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    chapter_id      BIGINT       NOT NULL,
    slug            VARCHAR(100) NOT NULL UNIQUE,
    section_code    VARCHAR(20)  NOT NULL,
    display_order   INT          NOT NULL,
    title           VARCHAR(180) NOT NULL,
    what_is_it      TEXT,
    why_use_it      TEXT,
    how_it_works    TEXT,
    daily_example   TEXT,
    visual_key      VARCHAR(80)  NOT NULL,
    key_points_json JSON,
    CONSTRAINT fk_topics_chapter FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE exercises (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    chapter_id      BIGINT       NOT NULL,
    slug            VARCHAR(80)  NOT NULL UNIQUE,
    exercise_code   VARCHAR(20)  NOT NULL,
    display_order   INT          NOT NULL,
    title           VARCHAR(180) NOT NULL,
    description     TEXT,
    CONSTRAINT fk_exercises_chapter FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE questions (
    id                BIGINT AUTO_INCREMENT PRIMARY KEY,
    exercise_id       BIGINT       NOT NULL,
    question_code     VARCHAR(40)  NOT NULL UNIQUE,
    display_order     INT          NOT NULL,
    question_text     TEXT         NOT NULL,
    simple_meaning    TEXT,
    required_concept  TEXT,
    visual_type       VARCHAR(80)  NOT NULL,
    final_answer      TEXT,
    is_verified       BOOLEAN      NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_questions_exercise FOREIGN KEY (exercise_id) REFERENCES exercises(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE question_steps (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    question_id     BIGINT       NOT NULL,
    step_order      INT          NOT NULL,
    title           VARCHAR(160) NOT NULL,
    formula_latex   TEXT,
    explanation     TEXT         NOT NULL,
    animation_key   VARCHAR(80),
    payload_json    JSON,
    CONSTRAINT fk_steps_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
    UNIQUE KEY uk_question_step (question_id, step_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE student_progress (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_key     VARCHAR(80)  NOT NULL,
    item_type       ENUM('TOPIC','QUESTION') NOT NULL,
    item_code       VARCHAR(80)  NOT NULL,
    status          ENUM('NOT_STARTED','IN_PROGRESS','COMPLETED') NOT NULL DEFAULT 'NOT_STARTED',
    last_step_index INT          NOT NULL DEFAULT 0,
    updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_student_item (student_key, item_type, item_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE practice_attempts (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_key     VARCHAR(80)  NOT NULL,
    question_code   VARCHAR(40)  NOT NULL,
    submitted_value TEXT         NOT NULL,
    is_correct      BOOLEAN      NOT NULL,
    hints_used      INT          NOT NULL DEFAULT 0,
    attempted_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_attempts_student_question (student_key, question_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
