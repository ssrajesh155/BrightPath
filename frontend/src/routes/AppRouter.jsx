import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HomePage } from '../pages/HomePage';
import { ClassesPage } from '../pages/ClassesPage';
import { SubjectsPage } from '../pages/SubjectsPage';
import { MathsChaptersPage } from '../pages/MathsChaptersPage';
import { ChapterPage } from '../pages/ChapterPage';
import { TopicLessonPage } from '../pages/TopicLessonPage';
import { ExerciseListPage } from '../pages/ExerciseListPage';
import { QuestionSolverPage } from '../pages/QuestionSolverPage';
import { ProgressPage } from '../pages/ProgressPage';
import { ScienceChaptersPage } from '../pages/ScienceChaptersPage';
import { ScienceChapterPage } from '../pages/ScienceChapterPage';
import { ScienceTopicPage } from '../pages/ScienceTopicPage';
import { ScienceSolverPage } from '../pages/ScienceSolverPage';
import { WaterDemoPage } from '../pages/WaterDemoPage';
import { AiAssistantPage } from '../pages/AiAssistantPage';
import { FloatingAiAssistant } from '../components/ai/FloatingAiAssistant';

export function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="flex min-h-screen flex-col bg-white text-[#134E4A]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />

            {/* Full Hierarchy: Classes → Subjects → Mathematics → Chapter → Topics & Exercises */}
            <Route path="/classes" element={<ClassesPage />} />
            <Route path="/classes/class-10" element={<SubjectsPage />} />
            <Route path="/classes/class-10/mathematics" element={<MathsChaptersPage />} />
            <Route path="/classes/class-10/mathematics/real-numbers" element={<ChapterPage />} />
            <Route
              path="/classes/class-10/mathematics/real-numbers/topics/:topicSlug"
              element={<TopicLessonPage />}
            />
            <Route
              path="/classes/class-10/mathematics/real-numbers/exercises/:exerciseSlug"
              element={<ExerciseListPage />}
            />
            <Route
              path="/classes/class-10/mathematics/real-numbers/exercises/:exerciseSlug/:questionCode"
              element={<QuestionSolverPage />}
            />

            <Route path="/progress" element={<ProgressPage />} />

            {/* Science Chapter 1: Chemical Reactions and Equations */}
            <Route path="/classes/class-10/science" element={<ScienceChaptersPage />} />
            <Route
              path="/classes/class-10/science/chemical-reactions-and-equations"
              element={<ScienceChapterPage />}
            />
            <Route
              path="/classes/class-10/science/chemical-reactions-and-equations/topics/:topicSlug"
              element={<ScienceTopicPage />}
            />
            <Route
              path="/classes/class-10/science/chemical-reactions-and-equations/exercises/:questionSlug"
              element={<ScienceSolverPage />}
            />
            <Route
              path="/classes/class-10/science/chemical-reactions-and-equations/water-molecule-demo"
              element={<WaterDemoPage />}
            />
            <Route path="/ai-tutor" element={<AiAssistantPage />} />

            {/* Clean redirects from earlier Milestone 1 routes */}
            <Route path="/dashboard" element={<Navigate to="/classes/class-10" replace />} />
            <Route
              path="/class-10/maths/real-numbers"
              element={<Navigate to="/classes/class-10/mathematics/real-numbers" replace />}
            />

            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <FloatingAiAssistant />
        <Footer />
      </div>
    </BrowserRouter>
  );
}
