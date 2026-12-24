-- Seed Chapter 1: Real Numbers (metadata, 5 topics, 4 exercises)

INSERT INTO chapters (slug, chapter_number, subject, class_level, title, edition, summary, is_published)
VALUES (
    'real-numbers',
    1,
    'Mathematics',
    10,
    'Real Numbers',
    'NCERT Full Edition (Topics 1.1–1.5, Exercises 1.1–1.4)',
    'Understand how numbers are built from primes, how Euclid''s division finds HCF, why some roots are irrational, and when fractions end as clean decimals — through interactive 3D visuals.',
    TRUE
);

SET @ch1 = (SELECT id FROM chapters WHERE slug = 'real-numbers');

INSERT INTO topics (chapter_id, slug, section_code, display_order, title, visual_key) VALUES
(@ch1, 'introduction-to-real-numbers', '1.1', 1, 'Introduction to Real Numbers', 'number-universe-3d'),
(@ch1, 'euclids-division-lemma', '1.2', 2, 'Euclid''s Division Lemma', 'division-blocks-3d'),
(@ch1, 'fundamental-theorem-of-arithmetic', '1.3', 3, 'Fundamental Theorem of Arithmetic', 'prime-tree-3d'),
(@ch1, 'revisiting-irrational-numbers', '1.4', 4, 'Revisiting Irrational Numbers', 'contradiction-scale-3d'),
(@ch1, 'decimal-expansions', '1.5', 5, 'Revisiting Rational Numbers and Their Decimal Expansions', 'decimal-conveyor-3d');

INSERT INTO exercises (chapter_id, slug, exercise_code, display_order, title, description) VALUES
(@ch1, 'exercise-1-1', '1.1', 1, 'Exercise 1.1 — Euclid''s Division Algorithm', '5 questions (7 solvable items) covering HCF by repeated division and remainder properties.'),
(@ch1, 'exercise-1-2', '1.2', 2, 'Exercise 1.2 — Fundamental Theorem of Arithmetic', '7 questions (15 solvable items) covering prime factorisation, HCF/LCM, trailing zeros, composites, and meeting times.'),
(@ch1, 'exercise-1-3', '1.3', 3, 'Exercise 1.3 — Revisiting Irrational Numbers', '3 questions (5 solvable items) covering proofs of irrationality by contradiction.'),
(@ch1, 'exercise-1-4', '1.4', 4, 'Exercise 1.4 — Decimal Expansions of Rationals', '3 questions (19 solvable items) covering terminating vs repeating expansions without long division.');
