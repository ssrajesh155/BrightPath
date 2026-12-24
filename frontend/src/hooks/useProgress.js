import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'brightpath_progress_v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { topics: {}, questions: {}, attempts: {} };
    const parsed = JSON.parse(raw);
    return {
      topics: parsed.topics || {},
      questions: parsed.questions || {},
      attempts: parsed.attempts || {},
    };
  } catch {
    return { topics: {}, questions: {}, attempts: {} };
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Tracks real student progress across topics, exercises, and practice attempts.
 * Persists immediately to localStorage and broadcasts updates across components.
 */
export function useProgress() {
  const [state, setState] = useState(loadProgress);

  useEffect(() => {
    const onSync = () => setState(loadProgress());
    window.addEventListener('brightpath-progress-updated', onSync);
    window.addEventListener('storage', onSync);
    return () => {
      window.removeEventListener('brightpath-progress-updated', onSync);
      window.removeEventListener('storage', onSync);
    };
  }, []);

  const commit = useCallback((updater) => {
    setState((prev) => {
      const next = updater(prev);
      saveProgress(next);
      window.dispatchEvent(new Event('brightpath-progress-updated'));
      return next;
    });
  }, []);

  const markTopicCompleted = useCallback(
    (topicSlug, completed = true) => {
      commit((prev) => {
        const topics = { ...prev.topics };
        if (completed) {
          topics[topicSlug] = { status: 'COMPLETED', updatedAt: new Date().toISOString() };
        } else {
          delete topics[topicSlug];
        }
        return { ...prev, topics };
      });
    },
    [commit]
  );

  const markQuestionCompleted = useCallback(
    (questionCode, completed = true) => {
      commit((prev) => {
        const questions = { ...prev.questions };
        if (completed) {
          questions[questionCode] = { status: 'COMPLETED', updatedAt: new Date().toISOString() };
        } else {
          delete questions[questionCode];
        }
        return { ...prev, questions };
      });
    },
    [commit]
  );

  const recordPracticeAttempt = useCallback(
    (questionCode, submittedValue, isCorrect) => {
      commit((prev) => {
        const attempts = { ...prev.attempts };
        const prevEntry = attempts[questionCode] || { count: 0, correct: false, lastValue: '' };
        attempts[questionCode] = {
          count: prevEntry.count + 1,
          correct: prevEntry.correct || isCorrect,
          lastValue: submittedValue,
          updatedAt: new Date().toISOString(),
        };
        const questions = { ...prev.questions };
        if (isCorrect) {
          questions[questionCode] = { status: 'COMPLETED', updatedAt: new Date().toISOString() };
        }
        return { ...prev, attempts, questions };
      });
    },
    [commit]
  );

  const resetAllProgress = useCallback(() => {
    commit(() => ({ topics: {}, questions: {}, attempts: {} }));
  }, [commit]);

  const isTopicCompleted = useCallback(
    (topicSlug) => state.topics[topicSlug]?.status === 'COMPLETED',
    [state.topics]
  );

  const isQuestionCompleted = useCallback(
    (questionCode) => state.questions[questionCode]?.status === 'COMPLETED',
    [state.questions]
  );

  return {
    progress: state,
    completedTopicsCount: Object.keys(state.topics).length,
    completedQuestionsCount: Object.keys(state.questions).length,
    isTopicCompleted,
    isQuestionCompleted,
    markTopicCompleted,
    markQuestionCompleted,
    recordPracticeAttempt,
    resetAllProgress,
  };
}
