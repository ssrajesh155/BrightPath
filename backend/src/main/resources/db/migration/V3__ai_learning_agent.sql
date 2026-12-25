-- BrightPath MySQL Schema (V3)
-- AI Learning Agent conversation history, multimodal question logs, and smart topic insights.

CREATE TABLE ai_conversations (
    id                BIGINT AUTO_INCREMENT PRIMARY KEY,
    conversation_uuid VARCHAR(64)  NOT NULL UNIQUE,
    student_key       VARCHAR(80)  NOT NULL,
    title             VARCHAR(180) NOT NULL,
    tutor_mode        ENUM('GENERAL','MATHS','SCIENCE') NOT NULL DEFAULT 'GENERAL',
    subject_context   VARCHAR(120),
    topic_slug        VARCHAR(120),
    created_at        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_ai_conv_student_updated (student_key, updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE ai_messages (
    id                     BIGINT AUTO_INCREMENT PRIMARY KEY,
    conversation_id        BIGINT       NOT NULL,
    role                   ENUM('USER','ASSISTANT') NOT NULL,
    content                MEDIUMTEXT   NOT NULL,
    tutor_mode             ENUM('GENERAL','MATHS','SCIENCE') NOT NULL DEFAULT 'GENERAL',
    has_image              BOOLEAN      NOT NULL DEFAULT FALSE,
    image_mime_type        VARCHAR(40),
    detected_topic         VARCHAR(140),
    weak_area_tag          VARCHAR(140),
    suggested_visual_route VARCHAR(240),
    provider               VARCHAR(40),
    model                  VARCHAR(80),
    prompt_tokens          INT,
    completion_tokens      INT,
    created_at             TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_ai_messages_conv FOREIGN KEY (conversation_id) REFERENCES ai_conversations(id) ON DELETE CASCADE,
    INDEX idx_ai_msg_conv_created (conversation_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE ai_topic_insights (
    id             BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_key    VARCHAR(80)  NOT NULL,
    subject        VARCHAR(40)  NOT NULL,
    topic_name     VARCHAR(140) NOT NULL,
    topic_slug     VARCHAR(120),
    question_count INT          NOT NULL DEFAULT 1,
    weakness_score INT          NOT NULL DEFAULT 1,
    last_question  VARCHAR(300),
    updated_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_ai_student_topic (student_key, topic_name),
    INDEX idx_ai_insights_student_weak (student_key, weakness_score, updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
