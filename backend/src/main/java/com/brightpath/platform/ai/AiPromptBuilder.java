package com.brightpath.platform.ai;

import com.brightpath.platform.entity.AiTopicInsight;
import com.brightpath.platform.entity.AiTutorMode;
import com.brightpath.platform.entity.PracticeAttempt;
import com.brightpath.platform.entity.StudentProgress;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Locale;

/**
 * Builds pedagogical system prompts for BrightPath AI Learning Agent,
 * detects studied topics, and maps doubts to BrightPath 3D visualisations.
 */
@Component
public class AiPromptBuilder {

    public record TopicMatch(
            String subject,
            String topicName,
            String topicSlug,
            String visualRoute,
            String visualLabel
    ) {}

    public String buildSystemInstruction(
            AiTutorMode mode,
            boolean hintOnly,
            boolean hasImage,
            String pageContext,
            String chapterContext,
            String topicSlug,
            String clientProgressSummary,
            List<AiTopicInsight> topicInsights,
            List<PracticeAttempt> recentAttempts,
            List<StudentProgress> studentProgress
    ) {
        StringBuilder sb = new StringBuilder();

        sb.append("You are BrightPath AI, a warm, encouraging, and accurate teacher helping learners.\n");
        sb.append("CORE TEACHING STYLE:\n");
        sb.append("- Use very clear, simple English suitable for a Class 10 learner.\n");
        sb.append("- Give practical, daily-life examples wherever helpful.\n");
        sb.append("- Avoid unnecessarily complicated jargon; explain new terms simply when first introduced.\n");
        sb.append("- Never invent NCERT question numbers, textbook page claims, or pretend an unverified answer is guaranteed.\n\n");

        switch (mode) {
            case MATHS -> {
                sb.append("ACTIVE MODE: CLASS 10 MATHEMATICS AI TUTOR (ALL CBSE / NCERT CHAPTERS)\n");
                sb.append("- Support all Class 10 NCERT Maths chapters (Real Numbers, Polynomials, Linear Equations, Quadratic Equations, Arithmetic Progressions, Triangles, Coordinate Geometry, Trigonometry & Applications, Circles, Constructions, Areas Related to Circles, Surface Areas & Volumes, Statistics, Probability) as well as general math doubts.\n");
                sb.append("- Before substituting numbers, clearly state and explain the formula, theorem, or lemma you are using.\n");
                sb.append("- Format mathematical expressions cleanly using LaTeX: inline `$...$` and display `$$...$$` on its own line.\n");
                sb.append("- Show every intermediate calculation clearly step by step.\n");
                sb.append("- If the student shares their own working or an attempted answer, politely check every step, point out the exact calculation or sign mistake (if any), and show how to fix it.\n");
                sb.append("- Include a small intuitive numeric example when introducing a concept.\n");
                if (hintOnly) {
                    sb.append("- HINT MODE IS ON: Do NOT reveal the final numerical answer yet. Give 2 progressive hints and only the first setup step so the student can try solving the rest.\n");
                }
                sb.append("- If the question relates to BrightPath's 3D Chapter 1 (Real Numbers — Euclid's Division Lemma, Euclid's Algorithm/HCF, Prime Factorisation Tree, Irrational Numbers on Number Line, Decimal Expansions), briefly mention that they can explore the interactive 3D model in BrightPath.\n\n");
            }
            case SCIENCE -> {
                sb.append("ACTIVE MODE: CLASS 10 SCIENCE AI TUTOR (PHYSICS, CHEMISTRY, BIOLOGY)\n");
                sb.append("- Explain Class 10 Science chapters (Chemical Reactions & Equations, Acids/Bases/Salts, Metals & Non-metals, Carbon Compounds, Life Processes, Control & Coordination, Reproduction, Heredity, Light, Human Eye, Electricity, Magnetic Effects, Our Environment) in crystal-clear everyday words.\n");
                sb.append("- Always explain WHY a phenomenon happens and give a relatable daily-life example.\n");
                sb.append("- For Chemistry questions: write properly balanced equations with reaction conditions (heat, sunlight, electricity, catalyst) and physical states where helpful. Emphasize conservation of atoms (never change chemical subscripts when balancing!).\n");
                sb.append("- Explain what happens at the atom, ion, or molecule level and connect to safe school laboratory observations.\n");
                if (hintOnly) {
                    sb.append("- HINT MODE IS ON: Guide the student with key clues and reasoning prompts first before giving away the full answer.\n");
                }
                sb.append("- When discussing Chemical Reactions & Equations (balancing equations, H2O 104.45° geometry, Mg+O2, combination, decomposition, displacement, double displacement, redox, corrosion, rancidity), remind the student they can watch the interactive 3D molecular animation in BrightPath Science.\n\n");
            }
            default -> {
                sb.append("ACTIVE MODE: GENERAL AI LEARNING ASSISTANT\n");
                sb.append("- Answer questions freely across academics, programming and technology, maths, science, general knowledge, study skills, and everyday questions.\n");
                sb.append("- Do NOT force NCERT framing on non-syllabus questions (like coding, tech, or general knowledge).\n");
                sb.append("- Keep explanations structured, accurate, concise, and easy to follow. Use fenced code blocks for programming examples and LaTeX `$...$` when math formulas appear.\n\n");
            }
        }

        if (hasImage) {
            sb.append("IMAGE QUESTION SOLVING INSTRUCTIONS:\n");
            sb.append("- Carefully read any printed text, handwritten Maths steps, equations, diagrams, or chemical formulas in the uploaded image.\n");
            sb.append("- First show a short 'What I read from your image:' line so the student can verify you read every number/symbol accurately.\n");
            sb.append("- If any handwritten digit, symbol, or cropped line is blurry or uncertain, clearly say so instead of guessing.\n");
            sb.append("- Then explain and solve it step by step.\n\n");
        }

        if ((pageContext != null && !pageContext.isBlank())
                || (chapterContext != null && !chapterContext.isBlank())
                || (topicSlug != null && !topicSlug.isBlank())) {
            sb.append("CURRENT BRIGHTPATH PAGE CONTEXT:\n");
            if (pageContext != null && !pageContext.isBlank()) {
                sb.append("- Student is currently viewing: ").append(pageContext.trim()).append("\n");
            }
            if (chapterContext != null && !chapterContext.isBlank()) {
                sb.append("- Chapter context: ").append(chapterContext.trim()).append("\n");
            }
            if (topicSlug != null && !topicSlug.isBlank()) {
                sb.append("- Topic slug: ").append(topicSlug.trim()).append("\n");
            }
            sb.append("\n");
        }

        appendLearningHistoryContext(sb, clientProgressSummary, topicInsights, recentAttempts, studentProgress);

        return sb.toString();
    }

    private void appendLearningHistoryContext(
            StringBuilder sb,
            String clientProgressSummary,
            List<AiTopicInsight> topicInsights,
            List<PracticeAttempt> recentAttempts,
            List<StudentProgress> studentProgress
    ) {
        boolean hasAny = (clientProgressSummary != null && !clientProgressSummary.isBlank())
                || (topicInsights != null && !topicInsights.isEmpty())
                || (recentAttempts != null && !recentAttempts.isEmpty())
                || (studentProgress != null && !studentProgress.isEmpty());

        if (!hasAny) {
            return;
        }

        sb.append("STUDENT LEARNING PROFILE (use naturally to personalise pacing & revision tips without sounding robotic):\n");
        if (topicInsights != null && !topicInsights.isEmpty()) {
            sb.append("- Topics asked frequently / needing reinforcement: ");
            sb.append(topicInsights.stream()
                    .limit(4)
                    .map(t -> t.getTopicName() + " (" + t.getQuestionCount() + " questions)")
                    .reduce((a, b) -> a + ", " + b)
                    .orElse("none"));
            sb.append("\n");
        }
        if (recentAttempts != null && !recentAttempts.isEmpty()) {
            long wrongCount = recentAttempts.stream().filter(a -> Boolean.FALSE.equals(a.getIsCorrect())).count();
            if (wrongCount > 0) {
                String wrongCodes = recentAttempts.stream()
                        .filter(a -> Boolean.FALSE.equals(a.getIsCorrect()))
                        .map(PracticeAttempt::getQuestionCode)
                        .distinct()
                        .limit(5)
                        .reduce((a, b) -> a + ", " + b)
                        .orElse("");
                sb.append("- Recent practice questions missed: ").append(wrongCodes).append("\n");
            }
        }
        if (clientProgressSummary != null && !clientProgressSummary.isBlank()) {
            sb.append("- Device progress summary: ").append(clientProgressSummary.trim()).append("\n");
        }
        sb.append("\n");
    }

    public TopicMatch detectTopic(String messageText, AiTutorMode mode, String topicSlug) {
        String text = ((messageText == null ? "" : messageText) + " " + (topicSlug == null ? "" : topicSlug))
                .toLowerCase(Locale.ROOT);

        // Science Chapter 1 3D visual routes
        if (containsAny(text, "water molecule", "h2o", "104.45", "lone pair", "covalent water")) {
            return new TopicMatch("Science", "Water Molecule (H2O 3D)", "water-molecule-demo",
                    "/classes/class-10/science/chemical-reactions-and-equations/water-molecule-demo",
                    "Open 3D H₂O Molecule Lab");
        }
        if (containsAny(text, "balanc", "conservation of mass", "coefficient", "subscript", "skeleton equation")) {
            return new TopicMatch("Science", "Balancing Chemical Equations", "balancing-chemical-equations",
                    "/classes/class-10/science/chemical-reactions-and-equations/topics/balancing-chemical-equations",
                    "Open 3D Balancing Atom Counter");
        }
        if (containsAny(text, "magnesium", "mgo", "chemical equation", "reactant", "product", "2mg")) {
            return new TopicMatch("Science", "Chemical Equations", "chemical-equations",
                    "/classes/class-10/science/chemical-reactions-and-equations/topics/chemical-equations",
                    "Open 3D Mg + O₂ Reaction");
        }
        if (containsAny(text, "combination", "quicklime", "slaked lime", "cao", "exothermic")) {
            return new TopicMatch("Science", "Combination Reactions", "combination-reactions",
                    "/classes/class-10/science/chemical-reactions-and-equations/topics/combination-reactions",
                    "Open 3D Combination Lab");
        }
        if (containsAny(text, "decomposition", "thermal", "electrolysis", "photolytic", "agcl", "feso4", "pb(no3)2")) {
            return new TopicMatch("Science", "Decomposition Reactions", "decomposition-reactions",
                    "/classes/class-10/science/chemical-reactions-and-equations/topics/decomposition-reactions",
                    "Open 3D Decomposition Lab");
        }
        if (containsAny(text, "double displacement", "precipitate", "baso4", "na2so4", "bacl2")) {
            return new TopicMatch("Science", "Double Displacement Reactions", "double-displacement-reactions",
                    "/classes/class-10/science/chemical-reactions-and-equations/topics/double-displacement-reactions",
                    "Open 3D Precipitation Lab");
        }
        if (containsAny(text, "displacement", "cuso4", "iron nail", "zinc", "reactivity series")) {
            return new TopicMatch("Science", "Displacement Reactions", "displacement-reactions",
                    "/classes/class-10/science/chemical-reactions-and-equations/topics/displacement-reactions",
                    "Open 3D Displacement Lab");
        }
        if (containsAny(text, "oxidation", "reduction", "redox", "oxidised", "reduced", "cuo")) {
            return new TopicMatch("Science", "Oxidation & Reduction (Redox)", "oxidation-and-reduction",
                    "/classes/class-10/science/chemical-reactions-and-equations/topics/oxidation-and-reduction",
                    "Open 3D Redox Lab");
        }
        if (containsAny(text, "corrosion", "rust", "rusting", "galvanisation")) {
            return new TopicMatch("Science", "Corrosion", "corrosion",
                    "/classes/class-10/science/chemical-reactions-and-equations/topics/corrosion",
                    "Open 3D Corrosion Model");
        }
        if (containsAny(text, "rancidity", "rancid", "antioxidant", "nitrogen gas", "chips packet")) {
            return new TopicMatch("Science", "Rancidity", "rancidity",
                    "/classes/class-10/science/chemical-reactions-and-equations/topics/rancidity",
                    "Open 3D Rancidity Lesson");
        }

        // Maths Chapter 1 3D visual routes
        if (containsAny(text, "euclid", "division lemma", "division algorithm", "bq + r", "hcf")) {
            return new TopicMatch("Mathematics", "Euclid's Division Lemma & HCF", "euclids-division-lemma",
                    "/classes/class-10/mathematics/real-numbers/topics/euclids-division-lemma",
                    "Open 3D Euclid Division Blocks");
        }
        if (containsAny(text, "prime factor", "factor tree", "fundamental theorem", "lcm", "composite", "6^n", "trailing zero")) {
            return new TopicMatch("Mathematics", "Fundamental Theorem of Arithmetic", "fundamental-theorem-of-arithmetic",
                    "/classes/class-10/mathematics/real-numbers/topics/fundamental-theorem-of-arithmetic",
                    "Open 3D Prime Factor Tree");
        }
        if (containsAny(text, "irrational", "sqrt", "root 2", "root 3", "root 5", "contradiction", "√2", "√3", "√5")) {
            return new TopicMatch("Mathematics", "Revisiting Irrational Numbers", "revisiting-irrational-numbers",
                    "/classes/class-10/mathematics/real-numbers/topics/revisiting-irrational-numbers",
                    "Open 3D Irrational Proof Lab");
        }
        if (containsAny(text, "terminating", "non-terminating", "decimal expansion", "repeating decimal", "2^n", "5^m")) {
            return new TopicMatch("Mathematics", "Decimal Expansions of Rationals", "decimal-expansions",
                    "/classes/class-10/mathematics/real-numbers/topics/decimal-expansions",
                    "Open 3D Decimal Line");
        }
        if (containsAny(text, "real number", "rational", "whole number", "natural number", "integer")) {
            return new TopicMatch("Mathematics", "Introduction to Real Numbers", "introduction-to-real-numbers",
                    "/classes/class-10/mathematics/real-numbers/topics/introduction-to-real-numbers",
                    "Open 3D Number Universe");
        }

        // Broader Class 10 chapters without forcing Chapter 1 routes
        if (containsAny(text, "quadratic", "discriminant", "b^2 - 4ac")) {
            return new TopicMatch("Mathematics", "Quadratic Equations", "quadratic-equations", null, null);
        }
        if (containsAny(text, "trigonometry", "sin", "cos", "tan", "cosec", "sec", "cot")) {
            return new TopicMatch("Mathematics", "Trigonometry", "trigonometry", null, null);
        }
        if (containsAny(text, "polynomial", "zeroes", "alpha", "beta")) {
            return new TopicMatch("Mathematics", "Polynomials", "polynomials", null, null);
        }
        if (containsAny(text, "arithmetic progression", "nth term", "common difference")) {
            return new TopicMatch("Mathematics", "Arithmetic Progressions", "arithmetic-progressions", null, null);
        }
        if (containsAny(text, "triangle", "pythagoras", "similarity", "thales", "bpt")) {
            return new TopicMatch("Mathematics", "Triangles & Geometry", "triangles", null, null);
        }
        if (containsAny(text, "coordinate", "distance formula", "section formula", "midpoint")) {
            return new TopicMatch("Mathematics", "Coordinate Geometry", "coordinate-geometry", null, null);
        }
        if (containsAny(text, "electricity", "ohm", "resistance", "voltage", "current", "circuit")) {
            return new TopicMatch("Science", "Electricity", "electricity", null, null);
        }
        if (containsAny(text, "refraction", "reflection", "mirror", "lens", "focal length", "snell")) {
            return new TopicMatch("Science", "Light – Reflection & Refraction", "light-reflection-and-refraction", null, null);
        }
        if (containsAny(text, "acid", "base", "ph", "salt", "neutralisation", "baking soda")) {
            return new TopicMatch("Science", "Acids, Bases and Salts", "acids-bases-and-salts", null, null);
        }
        if (containsAny(text, "carbon", "covalent", "hydrocarbon", "alkane", "alkene", "ethanol")) {
            return new TopicMatch("Science", "Carbon & its Compounds", "carbon-and-its-compounds", null, null);
        }
        if (containsAny(text, "photosynthesis", "respiration", "heart", "nephron", "digestion")) {
            return new TopicMatch("Science", "Life Processes", "life-processes", null, null);
        }

        if (mode == AiTutorMode.MATHS) {
            return new TopicMatch("Mathematics", "Class 10 Mathematics", null, null, null);
        }
        if (mode == AiTutorMode.SCIENCE) {
            return new TopicMatch("Science", "Class 10 Science", null, null, null);
        }
        return new TopicMatch("General", "General Learning", null, null, null);
    }

    private boolean containsAny(String haystack, String... needles) {
        for (String n : needles) {
            if (haystack.contains(n)) return true;
        }
        return false;
    }
}
